-- I'm Alive — Phase 4: optional cross-device sync + contribution review queue.
--
-- Design rules (GOVERNANCE.md):
--   * Every feature works with NO account; these tables are only used when a
--     user opts into sync with their email.
--   * RLS everywhere: a signed-in user only ever sees their OWN rows.
--   * Review status transitions (approved/rejected) are made by maintainers
--     with the service role — clients can only insert and read their own rows.
--
-- IDEMPOTENT: safe to run on every deploy (the build applies it via
-- scripts/apply-migration.mjs when POSTGRES_URL_* is present).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Profiles: 1:1 with auth.users, minimal.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles: insert own" on public.profiles;
create policy "profiles: insert own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- Sync snapshots: ONE row per user holding the serialised local dump
-- (the same JSON shape as Settings export). Last-write-wins by updated_at.
-- ---------------------------------------------------------------------------
create table if not exists public.sync_snapshots (
  user_id uuid primary key references auth.users (id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.sync_snapshots enable row level security;

drop policy if exists "snapshots: read own" on public.sync_snapshots;
create policy "snapshots: read own"
  on public.sync_snapshots for select
  using (auth.uid() = user_id);

drop policy if exists "snapshots: upsert own" on public.sync_snapshots;
create policy "snapshots: upsert own"
  on public.sync_snapshots for insert
  with check (auth.uid() = user_id);

drop policy if exists "snapshots: update own" on public.sync_snapshots;
create policy "snapshots: update own"
  on public.sync_snapshots for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists sync_snapshots_touch on public.sync_snapshots;
create trigger sync_snapshots_touch
  before update on public.sync_snapshots
  for each row
  execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Contributions: local proposals uploaded for maintainer review (the Phase 4
-- review queue). Clients insert and read their own rows only; approval and
-- rejection happen server-side via the service role.
-- ---------------------------------------------------------------------------
create table if not exists public.contributions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null check (type in ('learning', 'nature', 'correction')),
  title text not null,
  body text not null,
  source text,
  url text,
  license text,
  status text not null default 'pending'
    check (status in ('pending', 'exported', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  review_note text
);

alter table public.contributions enable row level security;

drop policy if exists "contributions: read own" on public.contributions;
create policy "contributions: read own"
  on public.contributions for select
  using (auth.uid() = user_id);

drop policy if exists "contributions: insert own" on public.contributions;
create policy "contributions: insert own"
  on public.contributions for insert
  with check (auth.uid() = user_id);

-- Helpful index for the reviewer queue (service role side).
create index if not exists contributions_status_idx
  on public.contributions (status, created_at desc);

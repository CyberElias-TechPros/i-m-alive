-- I'm Alive — Phase 4: collaboration backend.
--
-- Adds to 0001_init.sql (roles, review workflow, consent, history, discussion):
--   * profiles.role          — member / contributor / reviewer / admin
--   * first signed-in account bootstraps as admin (owner signs in first)
--   * audit_log              — every review decision and role change
--   * shares                 — per-entry consent: grant a named person read access
--   * contribution_revisions — version history, captured automatically on edit
--   * discussion_posts       — comments on contributions, with moderator hiding
--   * review_contribution()  — atomic approve/reject + audit (SECURITY DEFINER)
--
-- Design rules unchanged (GOVERNANCE.md): local-first app, account optional,
-- RLS everywhere, signed-in users only ever see what they are entitled to.
--
-- IDEMPOTENT: safe to run on every deploy (scripts/apply-migration.mjs runs
-- every file in supabase/migrations/ in order).

-- ---------------------------------------------------------------------------
-- Roles on profiles.
-- ---------------------------------------------------------------------------
alter table public.profiles
  add column if not exists role text not null default 'member';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_role_check'
  ) then
    alter table public.profiles
      add constraint profiles_role_check
      check (role in ('member', 'contributor', 'reviewer', 'admin'));
  end if;
end $$;

-- Security definer helpers used by RLS policies (bypass profiles RLS so the
-- check itself can never recurse through the policies that call it).
create or replace function public.is_reviewer()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('reviewer', 'admin')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Insert guard: the FIRST profile ever created becomes the admin (the owner
-- signs in first); nobody can self-promote afterwards.
create or replace function public.profiles_before_insert()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.profiles) then
    new.role := 'admin';
  elsif new.role is distinct from 'member' and not public.is_admin() then
    new.role := 'member';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_before_insert on public.profiles;
create trigger profiles_before_insert
  before insert on public.profiles
  for each row execute function public.profiles_before_insert();

-- Update guard: only an admin may change roles.
create or replace function public.profiles_before_update()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'only admins can change roles';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_before_update on public.profiles;
create trigger profiles_before_update
  before update on public.profiles
  for each row execute function public.profiles_before_update();

-- ---------------------------------------------------------------------------
-- Profiles RLS: own row always; reviewers/admins can read everyone (review
-- queue shows who submitted what); admins manage roles.
-- ---------------------------------------------------------------------------
drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own"
  on public.profiles for select
  using (auth.uid() = id or public.is_reviewer());

drop policy if exists "profiles: insert own" on public.profiles;
create policy "profiles: insert own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

-- ---------------------------------------------------------------------------
-- Audit log: review decisions, role changes. Reviewers read all; anyone reads
-- their own actions; rows are written by triggers / SECURITY DEFINER code.
-- ---------------------------------------------------------------------------
create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor uuid references auth.users (id) on delete set null,
  action text not null,
  entity text not null,
  entity_id uuid,
  detail jsonb,
  created_at timestamptz not null default now()
);

alter table public.audit_log enable row level security;

create index if not exists audit_log_entity_idx
  on public.audit_log (entity, created_at desc);
create index if not exists audit_log_time_idx
  on public.audit_log (created_at desc);

drop policy if exists "audit: read" on public.audit_log;
create policy "audit: read"
  on public.audit_log for select
  using (public.is_reviewer() or actor = auth.uid());

drop policy if exists "audit: insert own" on public.audit_log;
create policy "audit: insert own"
  on public.audit_log for insert
  with check (actor = auth.uid());

-- Every role change is audited (SECURITY DEFINER so it always lands).
create or replace function public.audit_profile_role()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    insert into public.audit_log (actor, action, entity, entity_id, detail)
    values (
      auth.uid(),
      'role:' || new.role,
      'profile',
      new.id,
      jsonb_build_object('from', old.role, 'to', new.role)
    );
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_audit_role on public.profiles;
create trigger profiles_audit_role
  after update on public.profiles
  for each row execute function public.audit_profile_role();

-- ---------------------------------------------------------------------------
-- Contributions: versioning columns + reviewer visibility/decisions.
-- ---------------------------------------------------------------------------
alter table public.contributions
  add column if not exists reviewed_by uuid references auth.users (id);
alter table public.contributions
  add column if not exists version integer not null default 1;
alter table public.contributions
  add column if not exists supersedes uuid
    references public.contributions (id) on delete set null;
alter table public.contributions
  add column if not exists updated_at timestamptz not null default now();

-- Version history: every content edit snapshots the previous version.
create table if not exists public.contribution_revisions (
  id uuid primary key default gen_random_uuid(),
  contribution_id uuid not null
    references public.contributions (id) on delete cascade,
  revision integer not null,
  title text not null,
  body text not null,
  source text,
  url text,
  changed_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (contribution_id, revision)
);

alter table public.contribution_revisions enable row level security;

drop policy if exists "revisions: read visible" on public.contribution_revisions;
create policy "revisions: read visible"
  on public.contribution_revisions for select
  using (
    exists (
      select 1 from public.contributions c
      where c.id = contribution_id
        and (c.user_id = auth.uid() or c.status = 'approved' or public.is_reviewer())
    )
  );

create or replace function public.contributions_before_update()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  new.updated_at := now();
  if new.title is distinct from old.title
     or new.body is distinct from old.body
     or new.source is distinct from old.source
     or new.url is distinct from old.url then
    new.version := old.version + 1;
    insert into public.contribution_revisions
      (contribution_id, revision, title, body, source, url, changed_by)
    values (old.id, old.version, old.title, old.body, old.source, old.url, auth.uid());
  end if;
  return new;
end;
$$;

drop trigger if exists contributions_versioning on public.contributions;
create trigger contributions_versioning
  before update on public.contributions
  for each row execute function public.contributions_before_update();

-- Shares first: the contributions read policy below references this table.
--
-- Shares: per-entry consent (the consent flow). The owner grants a named
-- email read access to ONE contribution; the grantee sees it after signing
-- in with that email. Revoke = delete the row.
create table if not exists public.shares (
  id uuid primary key default gen_random_uuid(),
  contribution_id uuid not null
    references public.contributions (id) on delete cascade,
  granted_by uuid not null references auth.users (id) on delete cascade,
  grantee_email text not null,
  created_at timestamptz not null default now(),
  unique (contribution_id, grantee_email)
);

alter table public.shares enable row level security;

drop policy if exists "shares: read" on public.shares;
create policy "shares: read"
  on public.shares for select
  using (
    granted_by = auth.uid()
    or grantee_email = lower(coalesce(auth.jwt() ->> 'email', ''))
    or public.is_reviewer()
  );

drop policy if exists "shares: grant" on public.shares;
create policy "shares: grant"
  on public.shares for insert
  with check (granted_by = auth.uid());

drop policy if exists "shares: revoke" on public.shares;
create policy "shares: revoke"
  on public.shares for delete
  using (granted_by = auth.uid());

-- Replace 0001's own-only read policy with commons-aware visibility:
--   * your own rows (any status),
--   * approved rows (public commons, readable even signed out),
--   * everything for reviewers (the queue),
--   * rows explicitly shared with your email (per-entry consent).
drop policy if exists "contributions: read own" on public.contributions;
drop policy if exists "contributions: insert own" on public.contributions;
drop policy if exists "contributions: read" on public.contributions;
create policy "contributions: read"
  on public.contributions for select
  using (
    auth.uid() = user_id
    or status = 'approved'
    or public.is_reviewer()
    or exists (
      select 1 from public.shares s
      where s.contribution_id = contributions.id
        and s.grantee_email = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

create policy "contributions: insert own"
  on public.contributions for insert
  with check (auth.uid() = user_id);

-- Authors may edit their own submissions only while they are still awaiting
-- review, and can never self-approve (status stays pending/exported).
drop policy if exists "contributions: update own pending" on public.contributions;
create policy "contributions: update own pending"
  on public.contributions for update
  using (auth.uid() = user_id and status in ('pending', 'exported'))
  with check (auth.uid() = user_id and status in ('pending', 'exported'));

-- Reviewers decide (also done atomically via review_contribution below).
drop policy if exists "contributions: review" on public.contributions;
create policy "contributions: review"
  on public.contributions for update
  using (public.is_reviewer())
  with check (public.is_reviewer());

-- ---------------------------------------------------------------------------
-- Review decision: atomic approve/reject + audit entry.
-- ---------------------------------------------------------------------------
create or replace function public.review_contribution(
  p_id uuid,
  p_decision text,
  p_note text default null
)
returns public.contributions
language plpgsql security definer
set search_path = public
as $$
declare
  v_row public.contributions;
begin
  if p_decision not in ('approved', 'rejected') then
    raise exception 'invalid decision';
  end if;
  if not public.is_reviewer() then
    raise exception 'not a reviewer';
  end if;

  update public.contributions
     set status = p_decision,
         reviewed_at = now(),
         review_note = p_note,
         reviewed_by = auth.uid()
   where id = p_id
     and status in ('pending', 'exported')
  returning * into v_row;

  if not found then
    raise exception 'contribution not pending';
  end if;

  insert into public.audit_log (actor, action, entity, entity_id, detail)
  values (
    auth.uid(),
    'review:' || p_decision,
    'contribution',
    p_id,
    jsonb_build_object('note', p_note, 'title', v_row.title)
  );

  return v_row;
end;
$$;

-- ---------------------------------------------------------------------------
-- Discussion: comments on contributions with moderator hiding.
-- ---------------------------------------------------------------------------
create table if not exists public.discussion_posts (
  id uuid primary key default gen_random_uuid(),
  contribution_id uuid not null
    references public.contributions (id) on delete cascade,
  author uuid not null references auth.users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  status text not null default 'visible'
    check (status in ('visible', 'hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.discussion_posts enable row level security;

create index if not exists discussion_posts_contribution_idx
  on public.discussion_posts (contribution_id, created_at);

drop trigger if exists discussion_posts_touch on public.discussion_posts;
create trigger discussion_posts_touch
  before update on public.discussion_posts
  for each row execute function public.touch_updated_at();

drop policy if exists "discussion: read" on public.discussion_posts;
create policy "discussion: read"
  on public.discussion_posts for select
  using (
    status = 'visible'
    or author = auth.uid()
    or public.is_reviewer()
  );

drop policy if exists "discussion: comment" on public.discussion_posts;
create policy "discussion: comment"
  on public.discussion_posts for insert
  with check (
    author = auth.uid()
    and exists (
      select 1 from public.contributions c
      where c.id = contribution_id
        and (c.user_id = auth.uid() or c.status = 'approved' or public.is_reviewer())
    )
  );

drop policy if exists "discussion: author update" on public.discussion_posts;
create policy "discussion: author update"
  on public.discussion_posts for update
  using (author = auth.uid())
  with check (author = auth.uid());

drop policy if exists "discussion: moderate" on public.discussion_posts;
create policy "discussion: moderate"
  on public.discussion_posts for update
  using (public.is_reviewer())
  with check (public.is_reviewer());

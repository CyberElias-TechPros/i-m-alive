-- I'm Alive — privacy controls: deletion rights (PRIVACY.md "Your controls").
--
--   * users can delete their own sync snapshot ("Delete backup");
--   * authors can withdraw their own submissions while still pending;
--   * authors can delete their own discussion comments.
-- Approved contributions and the audit log are intentionally NOT deletable by
-- users: the audit trail is immutable and approved content keeps its history
-- (EDITORIAL_POLICY.md — withdrawn content keeps its history for accountability).
--
-- IDEMPOTENT: safe to run on every deploy.

drop policy if exists "snapshots: delete own" on public.sync_snapshots;
create policy "snapshots: delete own"
  on public.sync_snapshots for delete
  using (auth.uid() = user_id);

drop policy if exists "contributions: withdraw own pending" on public.contributions;
create policy "contributions: withdraw own pending"
  on public.contributions for delete
  using (auth.uid() = user_id and status in ('pending', 'exported'));

drop policy if exists "discussion: delete own" on public.discussion_posts;
create policy "discussion: delete own"
  on public.discussion_posts for delete
  using (author = auth.uid());

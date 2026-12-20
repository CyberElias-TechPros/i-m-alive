// Collaboration client (Phase 4): review queue, roles, audit, per-entry
// consent, version history and discussion — the networked half of The Commons.
//
// Rules kept from sync.ts:
//   * INERT unless sync is configured (getClient() returns null → throw);
//   * everything here is opt-in and account-gated — the app itself stays
//     local-first: contributions are written locally first and only uploaded
//     when the author explicitly taps "Submit to the commons";
//   * RLS on the server is the real enforcement — these helpers just provide
//     typed access and clear errors.

import { getClient, currentUserId, currentEmail } from './sync';

export type Role = 'member' | 'contributor' | 'reviewer' | 'admin';
export type Decision = 'approved' | 'rejected';
export type ContributionType = 'learning' | 'nature' | 'correction';

/** Statuses that sit in the review queue (mirrors the DB check constraint). */
export const QUEUE_STATUSES = ['pending', 'exported'] as const;
/** Statuses a review decision may transition from. */
export const REVIEWABLE = QUEUE_STATUSES;

export interface RemoteContribution {
  id: string;
  user_id: string;
  type: ContributionType;
  title: string;
  body: string;
  source?: string | null;
  url?: string | null;
  license?: string | null;
  status: string;
  version: number;
  supersedes?: string | null;
  created_at: string;
  updated_at: string;
  reviewed_at?: string | null;
  review_note?: string | null;
  reviewed_by?: string | null;
}

export interface RemoteProfile {
  id: string;
  display_name?: string | null;
  role: Role;
}

export interface AuditEntry {
  id: string;
  actor?: string | null;
  action: string;
  entity: string;
  entity_id?: string | null;
  detail?: Record<string, unknown> | null;
  created_at: string;
}

export interface Revision {
  id: string;
  contribution_id: string;
  revision: number;
  title: string;
  body: string;
  source?: string | null;
  url?: string | null;
  changed_by?: string | null;
  created_at: string;
}

export interface Share {
  id: string;
  contribution_id: string;
  granted_by: string;
  grantee_email: string;
  created_at: string;
}

export interface DiscussionPost {
  id: string;
  contribution_id: string;
  author: string;
  body: string;
  status: 'visible' | 'hidden';
  created_at: string;
}

// ---------------------------------------------------------------------------
// Pure helpers (unit-tested).
// ---------------------------------------------------------------------------

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function canReview(role: Role | null | undefined): boolean {
  return role === 'reviewer' || role === 'admin';
}

export function canManageRoles(role: Role | null | undefined): boolean {
  return role === 'admin';
}

export function isDecision(value: unknown): value is Decision {
  return value === 'approved' || value === 'rejected';
}

export function isRole(value: unknown): value is Role {
  return (
    value === 'member' ||
    value === 'contributor' ||
    value === 'reviewer' ||
    value === 'admin'
  );
}

export function isContributionType(value: unknown): value is ContributionType {
  return value === 'learning' || value === 'nature' || value === 'correction';
}

/** Returns an error message, or null when the submission is valid. */
export function validateSubmission(input: {
  type: unknown;
  title: unknown;
  body: unknown;
  source?: unknown;
  url?: unknown;
}): string | null {
  if (!isContributionType(input.type)) return 'Choose a valid type.';
  if (typeof input.title !== 'string' || !input.title.trim()) {
    return 'A title is required.';
  }
  if (input.title.trim().length > 200) return 'Keep the title under 200 characters.';
  if (typeof input.body !== 'string' || !input.body.trim()) {
    return 'A description is required.';
  }
  if (input.body.trim().length > 10_000) {
    return 'Keep the description under 10,000 characters.';
  }
  if (input.source != null && String(input.source).length > 500) {
    return 'Keep the source under 500 characters.';
  }
  if (input.url != null && String(input.url).length > 2000) {
    return 'The source link is too long.';
  }
  return null;
}

/** Returns an error message, or null when the share is valid. */
export function validateShare(email: unknown): string | null {
  if (typeof email !== 'string' || !normalizeEmail(email)) {
    return 'Enter the email of the person to share with.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email))) {
    return 'That does not look like an email address.';
  }
  return null;
}

export function validateComment(body: unknown): string | null {
  if (typeof body !== 'string' || !body.trim()) return 'Write a comment first.';
  if (body.trim().length > 4000) return 'Keep comments under 4,000 characters.';
  return null;
}

// ---------------------------------------------------------------------------
// Client helpers.
// ---------------------------------------------------------------------------

function requireClient() {
  const supabase = getClient();
  if (!supabase) throw new Error('Collaboration features are not configured.');
  return supabase;
}

async function requireUser(): Promise<string> {
  const id = await currentUserId();
  if (!id) throw new Error('Sign in to use collaboration features.');
  return id;
}

/**
 * Creates/refreshes the signed-in user's profiles row (role defaults to
 * member; the FIRST row ever created bootstraps to admin server-side).
 * Safe to call on every sign-in.
 */
export async function ensureProfile(displayName?: string): Promise<Role> {
  const supabase = requireClient();
  const id = await requireUser();
  const { data: existing, error: readErr } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', id)
    .maybeSingle();
  if (readErr) throw new Error(readErr.message);
  if (!existing) {
    const { error } = await supabase
      .from('profiles')
      .insert({ id, display_name: displayName ?? null });
    if (error && !error.message.includes('duplicate')) {
      throw new Error(error.message);
    }
    const { data: created } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', id)
      .single();
    return (created?.role as Role) ?? 'member';
  }
  if (displayName != null) {
    await supabase
      .from('profiles')
      .update({ display_name: displayName })
      .eq('id', id);
  }
  return existing.role as Role;
}

/** The signed-in user's role, or null when not signed in / no profile yet. */
export async function fetchRole(): Promise<Role | null> {
  const supabase = getClient();
  const id = await currentUserId();
  if (!supabase || !id) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', id)
    .maybeSingle();
  if (error) return null;
  return data ? (data.role as Role) : null;
}

export interface SubmissionInput {
  type: ContributionType;
  title: string;
  body: string;
  source?: string;
  url?: string;
  license?: string;
}

/** Uploads one contribution for review. Returns the remote id. */
export async function submitContribution(input: SubmissionInput): Promise<string> {
  const problem = validateSubmission(input);
  if (problem) throw new Error(problem);
  const supabase = requireClient();
  const userId = await requireUser();
  const { data, error } = await supabase
    .from('contributions')
    .insert({
      user_id: userId,
      type: input.type,
      title: input.title.trim(),
      body: input.body.trim(),
      source: input.source?.trim() || null,
      url: input.url?.trim() || null,
      license: input.license?.trim() || null,
      status: 'pending',
    })
    .select('id')
    .single();
  if (error) throw new Error(error.message);
  return data.id as string;
}

/** Author edits their own still-pending submission (triggers a new revision). */
export async function updateContribution(
  id: string,
  patch: { title?: string; body?: string; source?: string; url?: string },
): Promise<void> {
  const supabase = requireClient();
  await requireUser();
  const { error } = await supabase
    .from('contributions')
    .update(patch)
    .eq('id', id);
  if (error) throw new Error(error.message);
}

/** The review queue (RLS limits non-reviewers to their own rows). */
export async function listQueue(): Promise<RemoteContribution[]> {
  const supabase = requireClient();
  await requireUser();
  const { data, error } = await supabase
    .from('contributions')
    .select('*')
    .in('status', [...QUEUE_STATUSES])
    .order('created_at', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as RemoteContribution[];
}

/** Everything the viewer is allowed to see (own + approved + all if reviewer). */
export async function listSubmissions(): Promise<RemoteContribution[]> {
  const supabase = requireClient();
  await requireUser();
  const { data, error } = await supabase
    .from('contributions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) throw new Error(error.message);
  return (data ?? []) as RemoteContribution[];
}

export async function listApproved(): Promise<RemoteContribution[]> {
  const supabase = requireClient();
  const { data, error } = await supabase
    .from('contributions')
    .select('*')
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) throw new Error(error.message);
  return (data ?? []) as RemoteContribution[];
}

/** Approve or reject — atomic server-side decision + audit entry. */
export async function review(
  id: string,
  decision: Decision,
  note?: string,
): Promise<void> {
  if (!isDecision(decision)) throw new Error('Invalid decision.');
  const supabase = requireClient();
  await requireUser();
  const { error } = await supabase.rpc('review_contribution', {
    p_id: id,
    p_decision: decision,
    p_note: note?.trim() || null,
  });
  if (error) throw new Error(error.message);
}

// ---------------------------------------------------------------------------
// Consent: per-entry shares.
// ---------------------------------------------------------------------------

export async function shareWith(
  contributionId: string,
  email: string,
): Promise<void> {
  const problem = validateShare(email);
  if (problem) throw new Error(problem);
  const supabase = requireClient();
  const userId = await requireUser();
  const { error } = await supabase.from('shares').upsert(
    {
      contribution_id: contributionId,
      granted_by: userId,
      grantee_email: normalizeEmail(email),
    },
    { onConflict: 'contribution_id,grantee_email', ignoreDuplicates: true },
  );
  if (error) throw new Error(error.message);
}

export async function revokeShare(shareId: string): Promise<void> {
  const supabase = requireClient();
  await requireUser();
  const { error } = await supabase.from('shares').delete().eq('id', shareId);
  if (error) throw new Error(error.message);
}

/** Shares the viewer has granted. */
export async function listSharesOut(): Promise<Share[]> {
  const supabase = requireClient();
  await requireUser();
  const { data, error } = await supabase
    .from('shares')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Share[];
}

/** Entries other people granted to the viewer's email. */
export async function listSharedWithMe(): Promise<RemoteContribution[]> {
  const supabase = requireClient();
  const email = await currentEmail();
  if (!email) return [];
  const { data, error } = await supabase
    .from('shares')
    .select('contribution:contributions(*)')
    .eq('grantee_email', normalizeEmail(email));
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as unknown as Array<{
    contribution: RemoteContribution | null;
  }>;
  return rows.map((r) => r.contribution).filter((c): c is RemoteContribution => Boolean(c));
}

// ---------------------------------------------------------------------------
// Discussion.
// ---------------------------------------------------------------------------

export async function addComment(
  contributionId: string,
  body: string,
): Promise<void> {
  const problem = validateComment(body);
  if (problem) throw new Error(problem);
  const supabase = requireClient();
  const userId = await requireUser();
  const { error } = await supabase.from('discussion_posts').insert({
    contribution_id: contributionId,
    author: userId,
    body: body.trim(),
  });
  if (error) throw new Error(error.message);
}

export async function listComments(
  contributionId: string,
): Promise<DiscussionPost[]> {
  const supabase = requireClient();
  const { data, error } = await supabase
    .from('discussion_posts')
    .select('*')
    .eq('contribution_id', contributionId)
    .order('created_at', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as DiscussionPost[];
}

/** All comments, with their contribution title (reviewer moderation view). */
export interface ModeratedComment extends DiscussionPost {
  contributionTitle?: string;
}

export async function listAllComments(): Promise<ModeratedComment[]> {
  const supabase = requireClient();
  await requireUser();
  const { data, error } = await supabase
    .from('discussion_posts')
    .select('*, contribution:contributions(title)')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as unknown as Array<
    DiscussionPost & { contribution: { title: string } | null }
  >;
  return rows.map((r) => ({
    ...r,
    contributionTitle: r.contribution?.title ?? undefined,
  }));
}

/** Hide (moderator) or unhide a comment. */
export async function setCommentStatus(
  id: string,
  status: 'visible' | 'hidden',
): Promise<void> {
  const supabase = requireClient();
  await requireUser();
  const { error } = await supabase
    .from('discussion_posts')
    .update({ status })
    .eq('id', id);
  if (error) throw new Error(error.message);
}

// ---------------------------------------------------------------------------
// Version history.
// ---------------------------------------------------------------------------

export async function listRevisions(
  contributionId: string,
): Promise<Revision[]> {
  const supabase = requireClient();
  const { data, error } = await supabase
    .from('contribution_revisions')
    .select('*')
    .eq('contribution_id', contributionId)
    .order('revision', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Revision[];
}

// ---------------------------------------------------------------------------
// Roles & audit.
// ---------------------------------------------------------------------------

export async function listProfiles(): Promise<RemoteProfile[]> {
  const supabase = requireClient();
  await requireUser();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, role')
    .order('role', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as RemoteProfile[];
}

/** Admin only — server-side trigger enforces this regardless. */
export async function setRole(profileId: string, role: Role): Promise<void> {
  if (!isRole(role)) throw new Error('Invalid role.');
  const supabase = requireClient();
  await requireUser();
  const { error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', profileId);
  if (error) throw new Error(error.message);
}

export async function listAudit(limit = 100): Promise<AuditEntry[]> {
  const supabase = requireClient();
  await requireUser();
  const { data, error } = await supabase
    .from('audit_log')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data ?? []) as AuditEntry[];
}

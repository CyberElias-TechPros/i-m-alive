// Optional cross-device sync (Phase 4) — the ONLY part of the app that talks to
// a network service, and it exists purely so a user can reach their data from
// another device. Everything else stays local-first.
//
// Activation rule: sync is compiled in but INERT unless the deployer sets a
// Supabase URL + publishable key — either VITE_SUPABASE_URL /
// VITE_SUPABASE_PUBLISHABLE_KEY (Vite convention) or the NEXT_PUBLIC_SUPABASE_*
// pair injected by the Vercel Supabase integration. Without either pair the app
// behaves exactly as before — no account, no requests, no keys required.
//
// Flow:  email + 6-digit code → session (stored by supabase-js) →
// push/pull of the same JSON dump Settings exports (last-write-wins).

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { WellMeDump } from '../db/database';

// Preferred names (Vite convention) and the names the Vercel Supabase
// integration injects (Next.js convention). Either pair activates sync.
const URL_KEYS = ['VITE_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL'] as const;
const KEY_KEYS = [
  'VITE_SUPABASE_PUBLISHABLE_KEY',
  'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
] as const;

type Env = Record<string, string | undefined>;

function env(): Env {
  return (import.meta as unknown as { env: Env }).env ?? {};
}

function first(e: Env, keys: readonly string[]): string | undefined {
  for (const k of keys) {
    if (e[k]) return e[k];
  }
  return undefined;
}

/** True only when the deployer has configured a sync backend. */
export function syncEnabled(e: Env = env()): boolean {
  return Boolean(first(e, URL_KEYS) && first(e, KEY_KEYS));
}

let client: SupabaseClient | null = null;

export function getClient(): SupabaseClient | null {
  const e = env();
  const url = first(e, URL_KEYS);
  const key = first(e, KEY_KEYS);
  if (!url || !key) return null;
  if (!client) {
    client = createClient(url, key);
  }
  return client;
}

export async function requestOtp(email: string): Promise<void> {
  const supabase = getClient();
  if (!supabase) throw new Error('Sync is not configured.');
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim().toLowerCase(),
  });
  if (error) throw new Error(error.message);
}

export async function verifyOtp(email: string, token: string): Promise<void> {
  const supabase = getClient();
  if (!supabase) throw new Error('Sync is not configured.');
  const { error } = await supabase.auth.verifyOtp({
    email: email.trim().toLowerCase(),
    token: token.trim(),
    type: 'email',
  });
  if (error) throw new Error(error.message);
}

export async function signOut(): Promise<void> {
  await getClient()?.auth.signOut();
}

export async function currentUserId(): Promise<string | null> {
  const supabase = getClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

/** Uploads the local dump. Last-write-wins on the server. */
export async function pushDump(dump: WellMeDump): Promise<string> {
  const supabase = getClient();
  const userId = await currentUserId();
  if (!supabase || !userId) throw new Error('Sign in to back up.');
  const { error } = await supabase
    .from('sync_snapshots')
    .upsert({ user_id: userId, payload: dump }, { onConflict: 'user_id' });
  if (error) throw new Error(error.message);
  const { data } = await supabase
    .from('sync_snapshots')
    .select('updated_at')
    .eq('user_id', userId)
    .single();
  return (data?.updated_at as string) ?? new Date().toISOString();
}

export interface PulledSnapshot {
  dump: WellMeDump;
  updatedAt: string;
}

/** Downloads the snapshot stored for the signed-in user, if any. */
export async function pullDump(): Promise<PulledSnapshot | null> {
  const supabase = getClient();
  const userId = await currentUserId();
  if (!supabase || !userId) throw new Error('Sign in to restore.');
  const { data, error } = await supabase
    .from('sync_snapshots')
    .select('payload, updated_at')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;
  const dump = data.payload as WellMeDump;
  if (typeof dump?.version !== 'number') {
    throw new Error('Remote backup is not a valid I’m Alive export.');
  }
  return { dump, updatedAt: data.updated_at as string };
}

/** Deletes this account's remote backup (privacy control — PRIVACY.md). */
export async function deleteDump(): Promise<void> {
  const supabase = getClient();
  const userId = await currentUserId();
  if (!supabase || !userId) throw new Error('Sign in to delete your backup.');
  const { error } = await supabase
    .from('sync_snapshots')
    .delete()
    .eq('user_id', userId);
  if (error) throw new Error(error.message);
}

/** Signed-in user's email, if a session exists. */
export async function currentEmail(): Promise<string | null> {
  const supabase = getClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user.email ?? null;
}

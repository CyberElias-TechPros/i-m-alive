// Optional cross-device sync (Phase 4) — the ONLY part of the app that talks to
// a network service, and it exists purely so a user can reach their data from
// another device. Everything else stays local-first.
//
// Activation rule: sync is compiled in but INERT unless the deployer sets
// VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY. Without them the app
// behaves exactly as before — no account, no requests, no keys required.
//
// Flow:  email + 6-digit code → session (stored by supabase-js) →
// push/pull of the same JSON dump Settings exports (last-write-wins).

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { WellMeDump } from '../db/database';

const URL_KEY = 'VITE_SUPABASE_URL';
const KEY_KEY = 'VITE_SUPABASE_PUBLISHABLE_KEY';

type Env = Record<string, string | undefined>;

function env(): Env {
  return (import.meta as unknown as { env: Env }).env ?? {};
}

/** True only when the deployer has configured a sync backend. */
export function syncEnabled(e: Env = env()): boolean {
  return Boolean(e[URL_KEY] && e[KEY_KEY]);
}

let client: SupabaseClient | null = null;

export function getClient(): SupabaseClient | null {
  if (!syncEnabled()) return null;
  if (!client) {
    const e = env();
    client = createClient(e[URL_KEY]!, e[KEY_KEY]!);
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

/** Signed-in user's email, if a session exists. */
export async function currentEmail(): Promise<string | null> {
  const supabase = getClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user.email ?? null;
}

import { describe, it, expect } from 'vitest';
import { syncEnabled, getClient } from './sync';

describe('sync activation (opt-in, keyless by default)', () => {
  it('is disabled when no env vars are configured', () => {
    expect(syncEnabled({})).toBe(false);
    expect(syncEnabled({ VITE_SUPABASE_URL: 'https://x.supabase.co' })).toBe(false);
    expect(syncEnabled({ VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_x' })).toBe(
      false,
    );
  });

  it('is enabled only when BOTH url and publishable key are set', () => {
    expect(
      syncEnabled({
        VITE_SUPABASE_URL: 'https://x.supabase.co',
        VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_x',
      }),
    ).toBe(true);
  });

  it('returns no client when sync is not configured', () => {
    // The test environment has no VITE_SUPABASE_* vars, so the app must be
    // fully inert: no client, no network, no account needed.
    expect(getClient()).toBeNull();
  });
});

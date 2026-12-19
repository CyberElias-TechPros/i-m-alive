import { describe, it, expect, beforeEach } from 'vitest';
import {
  ACCOUNT_OPTIONAL,
  createAccount,
  getAccount,
  removeAccount,
} from './account';
import { db, clearAll } from '../db/database';

describe('optional account', () => {
  beforeEach(async () => {
    await clearAll();
  });

  it('declares the account as optional for all features', () => {
    expect(ACCOUNT_OPTIONAL).toBe(true);
  });

  it('has no account by default — the full app works without one', async () => {
    expect(await getAccount()).toBeNull();
  });

  it('creates and reads a local profile', async () => {
    const profile = await createAccount('Ada', 'Ada@Example.com');
    expect(profile.displayName).toBe('Ada');
    expect(profile.email).toBe('ada@example.com');
    const loaded = await getAccount();
    expect(loaded?.email).toBe('ada@example.com');
  });

  it('rejects an invalid email', async () => {
    await expect(createAccount('Ada', 'not-an-email')).rejects.toThrow();
  });

  it('rejects an empty display name', async () => {
    await expect(createAccount('   ', 'a@b.co')).rejects.toThrow();
  });

  it('removes the profile without touching other data', async () => {
    await db.moods.add({ date: '2024-01-01', ts: 1, score: 5 });
    await createAccount('Ada', 'ada@example.com');
    await removeAccount();
    expect(await getAccount()).toBeNull();
    expect(await db.moods.count()).toBe(1);
  });
});

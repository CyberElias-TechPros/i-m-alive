// Optional account for I'm Alive.
//
// Product rule (see GOVERNANCE.md): EVERYTHING in the app works with no account.
// Personal data is stored locally (Dexie) and the full system is free. An account
// is an *option* a user can create only if they later want their data accessible
// from another device (cross-device sync ships with the collaboration phase).
// Nothing here gates any feature; no data leaves the device from this module.

import { db } from '../db/database';

export interface AccountProfile {
  displayName: string;
  email: string;
  createdAt: number;
}

const ACCOUNT_KEY = 'account';

/** Core features never require an account — local-first, free, no sign-in. */
export const ACCOUNT_OPTIONAL = true;

export async function getAccount(): Promise<AccountProfile | null> {
  const rec = await db.settings.get(ACCOUNT_KEY);
  return (rec?.value as AccountProfile | undefined) ?? null;
}

export async function createAccount(
  displayName: string,
  email: string,
): Promise<AccountProfile> {
  const trimmedName = displayName.trim();
  const trimmedEmail = email.trim().toLowerCase();
  if (!trimmedName) throw new Error('Display name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    throw new Error('Enter a valid email address.');
  }
  const profile: AccountProfile = {
    displayName: trimmedName,
    email: trimmedEmail,
    createdAt: Date.now(),
  };
  await db.settings.put({ key: ACCOUNT_KEY, value: profile });
  return profile;
}

/** Removes the optional profile. Local data is untouched — nothing to delete remotely. */
export async function removeAccount(): Promise<void> {
  await db.settings.delete(ACCOUNT_KEY);
}

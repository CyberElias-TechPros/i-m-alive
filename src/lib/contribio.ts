// Contribution export/import for The Commons.
//
// Contributions are written offline and reviewed by maintainers before they ship
// in a content pack (see GOVERNANCE.md). This module is pure and testable:
// it serialises local contributions to a portable JSON bundle and validates
// bundles coming back in.

import type { Contribution } from '../db/database';

export const CONTRIBUTION_FORMAT = 'im-alive-contributions' as const;

export interface ContributionBundle {
  format: typeof CONTRIBUTION_FORMAT;
  version: 1;
  exportedAt: string;
  contributions: Contribution[];
}

const VALID_TYPES = new Set(['learning', 'nature', 'correction']);
const VALID_STATUSES = new Set(['pending', 'exported']);

export function toContributionsJSON(list: Contribution[]): string {
  const bundle: ContributionBundle = {
    format: CONTRIBUTION_FORMAT,
    version: 1,
    exportedAt: new Date().toISOString(),
    contributions: list.map((c) => ({ ...c, status: 'exported' })),
  };
  return JSON.stringify(bundle, null, 2);
}

function isValidContribution(value: unknown): value is Contribution {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.title === 'string' &&
    v.title.trim().length > 0 &&
    typeof v.body === 'string' &&
    VALID_TYPES.has(v.type as string) &&
    VALID_STATUSES.has(v.status as string) &&
    typeof v.createdAt === 'number'
  );
}

/** Parses a contributions bundle; throws on a foreign/invalid file. */
export function parseContributionsJSON(text: string): Contribution[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Not valid JSON.');
  }
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    (parsed as ContributionBundle).format !== CONTRIBUTION_FORMAT
  ) {
    throw new Error('Not an I’m Alive contributions export.');
  }
  const raw = (parsed as ContributionBundle).contributions;
  if (!Array.isArray(raw)) throw new Error('Contributions list missing.');
  const valid = raw.filter(isValidContribution);
  if (valid.length === 0 && raw.length > 0) {
    throw new Error('No valid contributions found.');
  }
  return valid;
}

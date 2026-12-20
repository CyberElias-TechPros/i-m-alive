import { describe, it, expect } from 'vitest';
import {
  normalizeEmail,
  canReview,
  canManageRoles,
  isDecision,
  isRole,
  isContributionType,
  validateSubmission,
  validateShare,
  validateComment,
  QUEUE_STATUSES,
  REVIEWABLE,
} from './collab';

describe('roles', () => {
  it('only reviewers and admins may review', () => {
    expect(canReview('reviewer')).toBe(true);
    expect(canReview('admin')).toBe(true);
    expect(canReview('member')).toBe(false);
    expect(canReview('contributor')).toBe(false);
    expect(canReview(null)).toBe(false);
    expect(canReview(undefined)).toBe(false);
  });

  it('only admins may manage roles', () => {
    expect(canManageRoles('admin')).toBe(true);
    expect(canManageRoles('reviewer')).toBe(false);
    expect(canManageRoles('member')).toBe(false);
    expect(canManageRoles(null)).toBe(false);
  });

  it('validates role and decision values against the DB constraints', () => {
    expect(isRole('member')).toBe(true);
    expect(isRole('reviewer')).toBe(true);
    expect(isRole('root')).toBe(false);
    expect(isDecision('approved')).toBe(true);
    expect(isDecision('rejected')).toBe(true);
    expect(isDecision('pending')).toBe(false);
    expect(isContributionType('learning')).toBe(true);
    expect(isContributionType('news')).toBe(false);
  });

  it('queue statuses match the reviewable set', () => {
    expect([...QUEUE_STATUSES]).toEqual(['pending', 'exported']);
    expect([...REVIEWABLE]).toEqual(['pending', 'exported']);
  });
});

describe('normalizeEmail', () => {
  it('trims and lowercases for stable share lookups', () => {
    expect(normalizeEmail('  Friend@Example.COM ')).toBe('friend@example.com');
  });
});

describe('validateSubmission', () => {
  const valid = {
    type: 'learning' as const,
    title: 'Morning walks',
    body: 'Twenty minutes outside helps.',
  };

  it('accepts a valid submission', () => {
    expect(validateSubmission(valid)).toBeNull();
  });

  it('rejects missing title/body or bad type', () => {
    expect(validateSubmission({ ...valid, title: '   ' })).toMatch(/title/i);
    expect(validateSubmission({ ...valid, body: '' })).toMatch(/description/i);
    expect(
      validateSubmission({ ...valid, type: 'spam' as unknown as 'learning' }),
    ).toMatch(/type/i);
  });

  it('rejects oversized fields', () => {
    expect(validateSubmission({ ...valid, title: 'x'.repeat(201) })).toMatch(
      /200/,
    );
    expect(validateSubmission({ ...valid, body: 'x'.repeat(10_001) })).toMatch(
      /10,000/,
    );
  });
});

describe('validateShare', () => {
  it('requires a plausible email', () => {
    expect(validateShare('')).toMatch(/email/i);
    expect(validateShare('not-an-email')).toMatch(/look like/i);
    expect(validateShare('friend@example.com')).toBeNull();
    expect(validateShare('  Friend@Example.com ')).toBeNull();
  });
});

describe('validateComment', () => {
  it('requires non-empty text within the DB limit', () => {
    expect(validateComment('')).toMatch(/comment/i);
    expect(validateComment('   ')).toMatch(/comment/i);
    expect(validateComment('ok')).toBeNull();
    expect(validateComment('x'.repeat(4001))).toMatch(/4,000/);
  });
});

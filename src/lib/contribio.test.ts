import { describe, it, expect } from 'vitest';
import {
  toContributionsJSON,
  parseContributionsJSON,
  CONTRIBUTION_FORMAT,
} from './contribio';
import type { Contribution } from '../db/database';

const sample: Contribution[] = [
  {
    id: 1,
    type: 'learning',
    title: 'Shade-grown cacao',
    body: 'Cacao grown under forest canopy supports bird diversity.',
    source: 'Open-access agroforestry research',
    status: 'pending',
    createdAt: 1000,
  },
  {
    id: 2,
    type: 'correction',
    title: 'Fix planting month',
    body: 'Tomatoes are best sown Feb–Mar here, not Jan.',
    status: 'exported',
    createdAt: 2000,
  },
];

describe('contribio', () => {
  it('round-trips valid contributions', () => {
    const json = toContributionsJSON(sample);
    const parsed = parseContributionsJSON(json);
    expect(parsed).toHaveLength(2);
    expect(parsed[0].title).toBe('Shade-grown cacao');
    expect(parsed.every((c) => c.status === 'exported')).toBe(true);
  });

  it('marks every exported contribution as exported', () => {
    const parsed = parseContributionsJSON(toContributionsJSON(sample));
    expect(parsed[1].status).toBe('exported');
  });

  it('rejects a foreign JSON file', () => {
    expect(() => parseContributionsJSON('{"hello":"world"}')).toThrow();
  });

  it('rejects invalid JSON', () => {
    expect(() => parseContributionsJSON('not json')).toThrow();
  });

  it('filters rows that fail validation', () => {
    const bundle = {
      format: CONTRIBUTION_FORMAT,
      version: 1,
      exportedAt: new Date().toISOString(),
      contributions: [
        sample[0],
        { type: 'nope', title: '', body: 42, status: 'pending', createdAt: 1 },
        null,
      ],
    };
    const parsed = parseContributionsJSON(JSON.stringify(bundle));
    expect(parsed).toHaveLength(1);
    expect(parsed[0].title).toBe('Shade-grown cacao');
  });

  it('throws when every row is invalid', () => {
    const bundle = {
      format: CONTRIBUTION_FORMAT,
      version: 1,
      exportedAt: new Date().toISOString(),
      contributions: [{ title: '', body: '' }],
    };
    expect(() => parseContributionsJSON(JSON.stringify(bundle))).toThrow();
  });
});

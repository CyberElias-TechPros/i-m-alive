import { describe, it, expect } from 'vitest';
import { toLibraryJSON, parseLibraryJSON } from './libraryio';
import { FOODS } from './datasets/foods';
import { EXERCISES } from './datasets/exercises';

describe('library I/O', () => {
  it('round-trips the bundled library', () => {
    const json = toLibraryJSON(FOODS, EXERCISES);
    const parsed = parseLibraryJSON(json);
    expect(parsed.foods).toHaveLength(FOODS.length);
    expect(parsed.exercises).toHaveLength(EXERCISES.length);
    expect(parsed.foods[0].id).toBe(FOODS[0].id);
  });

  it('rejects a non-library JSON', () => {
    expect(() => parseLibraryJSON('{"hello":1}')).toThrow();
  });

  it('drops invalid entries but keeps valid ones', () => {
    const bad = JSON.stringify({
      format: 'im-alive-library',
      version: 1,
      exportedAt: '2026-01-01T00:00:00Z',
      foods: [
        { id: 'ok', name: 'Ok', category: 'Fruits', energyKcal: 1, proteinG: 1, fatG: 1, carbG: 1, fiberG: 1 },
        { id: 'bad' }, // missing fields
      ],
      exercises: [],
    });
    const parsed = parseLibraryJSON(bad);
    expect(parsed.foods).toHaveLength(1);
    expect(parsed.exercises).toHaveLength(0);
  });

  it('throws when nothing valid is present', () => {
    const empty = JSON.stringify({
      format: 'im-alive-library',
      version: 1,
      foods: [{ id: 'x' }],
      exercises: [{ id: 'y' }],
    });
    expect(() => parseLibraryJSON(empty)).toThrow();
  });
});

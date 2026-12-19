import { describe, it, expect } from 'vitest';
import { FOODS, type FoodRecord } from './foods';
import { EXERCISES, type ExerciseRecord } from './exercises';

describe('bundled food dataset (USDA FDC, CC0)', () => {
  it('has unique ids and required fields', () => {
    const ids = new Set<string>();
    for (const f of FOODS as FoodRecord[]) {
      expect(f.id).toBeTruthy();
      expect(f.name).toBeTruthy();
      expect(f.category).toBeTruthy();
      expect(typeof f.energyKcal).toBe('number');
      expect(typeof f.proteinG).toBe('number');
      expect(typeof f.fatG).toBe('number');
      expect(typeof f.carbG).toBe('number');
      expect(typeof f.fiberG).toBe('number');
      expect(f.license).toBe('CC0');
      expect(f.source).toMatch(/USDA/i);
      expect(ids.has(f.id)).toBe(false);
      ids.add(f.id);
    }
  });

  it('includes West-African staples', () => {
    const names = FOODS.map((f) => f.name.toLowerCase());
    expect(names.some((n) => n.includes('cassava'))).toBe(true);
    expect(names.some((n) => n.includes('yam'))).toBe(true);
    expect(names.some((n) => n.includes('plantain'))).toBe(true);
  });
});

describe('bundled exercise dataset (MoveKit-style, CC BY 4.0)', () => {
  it('has unique ids, bodyweight, and instructions', () => {
    const ids = new Set<string>();
    for (const e of EXERCISES as ExerciseRecord[]) {
      expect(e.id).toBeTruthy();
      expect(e.name).toBeTruthy();
      expect(e.equipment).toBe('bodyweight');
      expect(e.instructions.length).toBeGreaterThan(0);
      expect(e.muscleGroups.length).toBeGreaterThan(0);
      expect(ids.has(e.id)).toBe(false);
      ids.add(e.id);
    }
  });
});

import { describe, it, expect } from 'vitest';
import { recommendContent } from './recommend';
import type { SuggestionState } from './rules';

const good: SuggestionState = {
  hasMoodToday: true,
  todaysMoodScore: 5,
  natureCountLast2Days: 1,
  activityCountToday: 1,
  waterMlToday: 2000,
  journalCountLast3Days: 1,
  lastSleepQuality: 5,
  hour: 14,
};

describe('recommendContent', () => {
  it('always returns at least one nature pick, one learning item, and a programme', () => {
    const r = recommendContent(good);
    expect(r.nature.length).toBeGreaterThan(0);
    expect(r.learning.length).toBeGreaterThan(0);
    expect(r.programme).toBeTruthy();
  });

  it('recommends nature + mind/connection learning when mood is low', () => {
    const r = recommendContent({ ...good, hasMoodToday: true, todaysMoodScore: 1 });
    expect(r.nature.length).toBeGreaterThan(0);
    expect(r.learning.some((l) => l.topic === 'Mind' || l.topic === 'Nature')).toBe(true);
    expect(r.programme?.id).toBe('prog-30-wild');
  });

  it('recommends nutrition learning when water is low', () => {
    const r = recommendContent({ ...good, waterMlToday: 0 });
    expect(r.learning.some((l) => l.topic === 'Nutrition')).toBe(true);
  });

  it('recommends movement content when no activity logged', () => {
    const r = recommendContent({ ...good, activityCountToday: 0 });
    expect(r.learning.some((l) => l.topic === 'Movement')).toBe(true);
    expect(r.programme?.id).toBe('prog-ground-move');
  });

  it('recommends sleep content when recent sleep was poor', () => {
    const r = recommendContent({ ...good, lastSleepQuality: 1 });
    expect(r.learning.some((l) => l.topic === 'Sleep')).toBe(true);
    expect(r.programme?.id).toBe('prog-rest-sky');
  });

  it('does not duplicate by id', () => {
    const r = recommendContent({
      ...good,
      hasMoodToday: false,
      natureCountLast2Days: 0,
      waterMlToday: 0,
      activityCountToday: 0,
      lastSleepQuality: 1,
    });
    const ids = r.learning.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

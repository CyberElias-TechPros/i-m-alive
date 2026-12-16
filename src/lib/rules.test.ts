import { describe, it, expect } from 'vitest';
import { evaluateSuggestions, type SuggestionState } from './rules';

const base: SuggestionState = {
  hasMoodToday: true,
  todaysMoodScore: 4,
  natureCountLast2Days: 1,
  activityCountToday: 1,
  waterMlToday: 1500,
  journalCountLast3Days: 1,
  lastSleepQuality: 4,
  hour: 14,
};

describe('evaluateSuggestions', () => {
  it('returns no nudges when everything is well', () => {
    const out = evaluateSuggestions(base);
    expect(out).toHaveLength(0);
  });

  it('suggests a nature moment when mood is low', () => {
    const out = evaluateSuggestions({ ...base, hasMoodToday: true, todaysMoodScore: 1 });
    expect(out[0].id).toBe('mood-low');
    expect(out[0].domain).toBe('Nature');
  });

  it('suggests logging mood when none logged today', () => {
    const out = evaluateSuggestions({ ...base, hasMoodToday: false });
    expect(out[0].id).toBe('mood-missing');
  });

  it('suggests nature when no outdoor time in 2 days', () => {
    const out = evaluateSuggestions({ ...base, natureCountLast2Days: 0 });
    expect(out.some((s) => s.id === 'no-nature')).toBe(true);
  });

  it('suggests movement when none logged today', () => {
    const out = evaluateSuggestions({ ...base, activityCountToday: 0 });
    expect(out.some((s) => s.id === 'no-move')).toBe(true);
  });

  it('does not nudge hydration before 10am even if water is low', () => {
    const out = evaluateSuggestions({ ...base, waterMlToday: 0, hour: 8 });
    expect(out.some((s) => s.id === 'low-water')).toBe(false);
  });

  it('nudges hydration after 10am when water is low', () => {
    const out = evaluateSuggestions({ ...base, waterMlToday: 0, hour: 12 });
    expect(out.some((s) => s.id === 'low-water')).toBe(true);
  });

  it('suggests sleep wind-down when recent sleep was poor', () => {
    const out = evaluateSuggestions({ ...base, lastSleepQuality: 1 });
    expect(out.some((s) => s.id === 'poor-sleep')).toBe(true);
  });

  it('caps the number of suggestions at the limit', () => {
    const allEmpty: SuggestionState = {
      hasMoodToday: false,
      natureCountLast2Days: 0,
      activityCountToday: 0,
      waterMlToday: 0,
      journalCountLast3Days: 0,
      lastSleepQuality: 1,
      hour: 14,
    };
    const out = evaluateSuggestions(allEmpty, 2);
    expect(out).toHaveLength(2);
  });

  it('ranks by priority (low mood beats low water)', () => {
    const out = evaluateSuggestions({
      ...base,
      hasMoodToday: true,
      todaysMoodScore: 2,
      waterMlToday: 0,
      hour: 14,
    });
    expect(out[0].priority).toBeGreaterThanOrEqual(out[1].priority);
    expect(out[0].id).toBe('mood-low');
  });
});

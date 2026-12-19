import { describe, it, expect } from 'vitest';
import {
  currentStreak,
  completionRate,
  sleepHours,
  average,
  habitDoneDates,
} from './stats';
import type { HabitLog } from '../db/database';

describe('currentStreak', () => {
  it('returns 0 with no dates', () => {
    expect(currentStreak(new Set())).toBe(0);
  });

  it('counts consecutive days ending today', () => {
    const today = new Date();
    const d = (offset: number) => {
      const x = new Date(today);
      x.setDate(x.getDate() - offset);
      return x.toISOString().slice(0, 10);
    };
    const set = new Set([d(0), d(1), d(2)]);
    expect(currentStreak(set)).toBe(3);
  });

  it('allows yesterday as anchor when today missing', () => {
    const today = new Date();
    const d = (offset: number) => {
      const x = new Date(today);
      x.setDate(x.getDate() - offset);
      return x.toISOString().slice(0, 10);
    };
    const set = new Set([d(1), d(2)]);
    expect(currentStreak(set)).toBe(2);
  });

  it('returns 0 when neither today nor yesterday are done', () => {
    const today = new Date();
    const d = (offset: number) => {
      const x = new Date(today);
      x.setDate(x.getDate() - offset);
      return x.toISOString().slice(0, 10);
    };
    const set = new Set([d(3), d(4)]);
    expect(currentStreak(set)).toBe(0);
  });
});

describe('completionRate', () => {
  it('computes fraction done over given days', () => {
    const days = ['2024-01-01', '2024-01-02', '2024-01-03'];
    expect(completionRate(new Set(['2024-01-01', '2024-01-03']), days)).toBeCloseTo(2 / 3);
  });
});

describe('sleepHours', () => {
  it('handles same-day sleep', () => {
    expect(sleepHours('23:00', '07:00')).toBe(8);
  });
  it('handles crossing midnight', () => {
    expect(sleepHours('22:30', '06:00')).toBe(7.5);
  });
});

describe('average', () => {
  it('returns 0 for empty', () => {
    expect(average([])).toBe(0);
  });
  it('averages numbers', () => {
    expect(average([1, 2, 3])).toBe(2);
  });
});

describe('habitDoneDates', () => {
  it('collects done dates for a habit', () => {
    const logs: HabitLog[] = [
      { habitId: 1, date: '2024-01-01', done: true },
      { habitId: 1, date: '2024-01-02', done: false },
      { habitId: 2, date: '2024-01-01', done: true },
    ];
    const set = habitDoneDates(logs, 1);
    expect(set.has('2024-01-01')).toBe(true);
    expect(set.has('2024-01-02')).toBe(false);
    expect(set.has('2024-01-03')).toBe(false);
  });
});

import { dateKey } from './date';
import type { HabitLog } from '../db/database';

export const MOOD_LABELS: Record<number, string> = {
  1: 'Rough',
  2: 'Low',
  3: 'Okay',
  4: 'Good',
  5: 'Great',
};

export const MOOD_EMOJI: Record<number, string> = {
  1: '😣',
  2: '😔',
  3: '😐',
  4: '🙂',
  5: '😄',
};

/**
 * Current streak for a set of completed date keys.
 * Anchors on today; if today isn't done yet, allows yesterday as the anchor
 * so the streak doesn't show 0 just because the user hasn't logged today.
 */
export function currentStreak(doneDates: Set<string>): number {
  if (doneDates.size === 0) return 0;
  const d = new Date();
  const today = dateKey(d);
  if (!doneDates.has(today)) {
    d.setDate(d.getDate() - 1);
    if (!doneDates.has(dateKey(d))) return 0;
  }
  let streak = 0;
  while (doneDates.has(dateKey(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

/** Build a Set of completed date keys for one habit from its logs. */
export function habitDoneDates(logs: HabitLog[], habitId: number): Set<string> {
  const set = new Set<string>();
  for (const log of logs) {
    if (log.habitId === habitId && log.done) set.add(log.date);
  }
  return set;
}

/** How many distinct days in the last `n` days a habit was done. */
export function completionRate(
  doneDates: Set<string>,
  days: string[],
): number {
  if (days.length === 0) return 0;
  const done = days.filter((d) => doneDates.has(d)).length;
  return done / days.length;
}

export function average(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

/** Rough nightly sleep duration in hours from HH:mm bedtime/wake times. */
export function sleepHours(bedtime: string, wakeTime: string): number {
  const [bh, bm] = bedtime.split(':').map(Number);
  const [wh, wm] = wakeTime.split(':').map(Number);
  let mins = wh * 60 + wm - (bh * 60 + bm);
  if (mins <= 0) mins += 24 * 60;
  return Math.round((mins / 60) * 10) / 10;
}

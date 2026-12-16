import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Habit } from './database';
import { todayKey } from '../lib/date';

// Thin reactive wrappers around Dexie. useLiveQuery returns `undefined` while
// the DB is loading, so every hook defaults to `[]` for predictable rendering.

export function useMoods() {
  return (
    useLiveQuery(() => db.moods.orderBy('ts').reverse().toArray(), [], []) ?? []
  );
}

export function useTodaysMood() {
  const today = todayKey();
  return useLiveQuery(
    () => db.moods.where('date').equals(today).first(),
    [today],
    undefined,
  );
}

export function useHabits(): Habit[] {
  const habits = useLiveQuery(
    async () => {
      const all = await db.habits.filter((h) => !h.archived).toArray();
      return all.sort((a, b) => a.createdAt - b.createdAt);
    },
    [],
    [] as Habit[],
  );
  return habits ?? [];
}

export function useHabitLogs() {
  return useLiveQuery(() => db.habitLogs.toArray(), [], []) ?? [];
}

export function useJournals() {
  return (
    useLiveQuery(() => db.journals.orderBy('ts').reverse().toArray(), [], []) ?? []
  );
}

export function useWaterLogs() {
  const today = todayKey();
  return (
    useLiveQuery(
      () => db.waterLogs.where('date').equals(today).toArray(),
      [today],
      [],
    ) ?? []
  );
}

export function useMeals() {
  const today = todayKey();
  return (
    useLiveQuery(
      () => db.meals.where('date').equals(today).toArray(),
      [today],
      [],
    ) ?? []
  );
}

export function useSleepLogs() {
  return (
    useLiveQuery(() => db.sleepLogs.orderBy('ts').reverse().toArray(), [], []) ??
    []
  );
}

export function useActivities() {
  return (
    useLiveQuery(() => db.activities.orderBy('ts').reverse().toArray(), [], []) ??
    []
  );
}

export function useNatureLogs() {
  return useLiveQuery(() => db.natureLogs.toArray(), [], []) ?? [];
}

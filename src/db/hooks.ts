import { useLiveQuery } from 'dexie-react-hooks';
import { useMemo } from 'react';
import { db, type Habit } from './database';
import { todayKey, lastNDays } from '../lib/date';
import { FOODS, type FoodRecord } from '../lib/datasets/foods';
import { EXERCISES, type ExerciseRecord } from '../lib/datasets/exercises';
import {
  evaluateSuggestions,
  type Suggestion,
  type SuggestionState,
} from '../lib/rules';
import { recommendContent, type Recommendations } from '../lib/recommend';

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

export function useFoods(): FoodRecord[] {
  const dbFoods =
    useLiveQuery(() => db.foods.orderBy('category').toArray(), [], []) ?? [];
  return dbFoods.length > 0 ? dbFoods : FOODS;
}

export function useExercises(): ExerciseRecord[] {
  const dbExercises =
    useLiveQuery(() => db.exercises.orderBy('category').toArray(), [], []) ?? [];
  return dbExercises.length > 0 ? dbExercises : EXERCISES;
}

/**
 * Shared, memoised wellness snapshot derived from live local data. Both the
 * rules engine and the recommender read from this so they never diverge.
 */
export function useWellnessState(): SuggestionState {
  const moods = useTodaysMood();
  const nature = useNatureLogs();
  const activities = useActivities();
  const water = useWaterLogs();
  const journals = useJournals();
  const sleep = useSleepLogs();
  const today = todayKey();
  const last2 = lastNDays(2);
  const last3 = lastNDays(3);

  return useMemo(
    () => ({
      hasMoodToday: !!moods,
      todaysMoodScore: moods?.score,
      natureCountLast2Days: nature.filter((n) => last2.includes(n.date)).length,
      activityCountToday: activities.filter((a) => a.date === today).length,
      waterMlToday: water.reduce((a, w) => a + w.amountMl, 0),
      journalCountLast3Days: journals.filter((j) => last3.includes(j.date)).length,
      lastSleepQuality: sleep[0]?.quality,
      hour: new Date().getHours(),
    }),
    [moods, nature, activities, water, journals, sleep],
  );
}

/**
 * The gentle-nudge rules engine, wired to live local data. Pure evaluation
 * lives in lib/rules.ts.
 */
export function useSuggestions(): Suggestion[] {
  const state = useWellnessState();
  return useMemo(() => evaluateSuggestions(state), [state]);
}

/** Personalised content picks for the current day, built on the same engine. */
export function useRecommendations(): Recommendations {
  const state = useWellnessState();
  return useMemo(() => recommendContent(state), [state]);
}

import { useLiveQuery } from 'dexie-react-hooks';
import { useMemo, useState, useEffect } from 'react';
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
import {
  requestPermission,
  sendNotification,
  currentPermission,
  notificationsSupported,
} from '../lib/notify';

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

/**
 * Daily reminder setting, fully local. Persists the enabled flag and hour in
 * IndexedDB and schedules a one-per-day "nature moment" notification while the
 * app is open. No server, no tracking.
 */
export function useDailyReminder() {
  const [enabled, setEnabled] = useState(false);
  const [hour, setHour] = useState(9);
  const [permission, setPermission] = useState<ReturnType<typeof currentPermission>>(
    () => (notificationsSupported() ? currentPermission() : 'unsupported'),
  );

  useEffect(() => {
    void (async () => {
      const e = await db.settings.get('dailyReminder');
      const h = await db.settings.get('reminderHour');
      if (e) setEnabled(Boolean(e.value));
      if (h && typeof h.value === 'number') setHour(h.value);
    })();
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      const now = new Date();
      const next = new Date();
      next.setHours(hour, 0, 0, 0);
      if (next <= now) next.setDate(next.getDate() + 1);
      const ms = next.getTime() - now.getTime();
      timer = setTimeout(() => {
        void (async () => {
          const today = todayKey();
          const last = await db.settings.get('lastReminderDate');
          if (last?.value !== today) {
            sendNotification(
              "I'm Alive — a small moment outdoors?",
              'Five minutes outside can reset your whole day.',
            );
            await db.settings.put({ key: 'lastReminderDate', value: today });
          }
          schedule();
        })();
      }, ms);
    };
    schedule();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [enabled, hour]);

  const setReminder = async (on: boolean) => {
    setEnabled(on);
    await db.settings.put({ key: 'dailyReminder', value: on });
    if (on && notificationsSupported()) {
      const p = await requestPermission();
      setPermission(p);
    }
  };

  const setReminderHour = async (h: number) => {
    setHour(h);
    await db.settings.put({ key: 'reminderHour', value: h });
  };

  return { enabled, hour, permission, setReminder, setReminderHour };
}

import Dexie, { type Table } from 'dexie';
import { FOODS, type FoodRecord } from '../lib/datasets/foods';
import { EXERCISES, type ExerciseRecord } from '../lib/datasets/exercises';

// ---------------------------------------------------------------------------
// I'm Alive local-first data layer.
// Everything lives in the browser via IndexedDB (Dexie). There is no server,
// no account and no mandatory network call. Data export/import is handled in
// Settings so users keep full ownership of their information.
// ---------------------------------------------------------------------------

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface MoodRecord {
  id?: number;
  date: string; // yyyy-MM-dd
  ts: number; // epoch ms
  score: number; // 1..5
  emotion?: string;
  note?: string;
}

export interface Habit {
  id?: number;
  name: string;
  description?: string;
  color?: string;
  createdAt: number;
  archived?: boolean;
}

export interface HabitLog {
  id?: number;
  habitId: number;
  date: string;
  done: boolean;
}

export interface JournalEntry {
  id?: number;
  date: string;
  ts: number;
  title?: string;
  body: string;
  mood?: number;
}

export interface WaterLog {
  id?: number;
  date: string;
  ts: number;
  amountMl: number;
}

export interface MealLog {
  id?: number;
  date: string;
  ts: number;
  meal: MealType;
  description: string;
}

export interface SleepLog {
  id?: number;
  date: string;
  ts: number;
  bedtime: string; // HH:mm
  wakeTime: string; // HH:mm
  quality: number; // 1..5
  note?: string;
}

export interface ActivityLog {
  id?: number;
  date: string;
  ts: number;
  type: string;
  durationMin: number;
  note?: string;
}

export interface NatureLog {
  id?: number;
  activityId: string;
  date: string;
  ts: number;
}

/** A personally pinned nature place (offline discovery — no map tiles/keys). */
export interface Place {
  id?: number;
  name: string;
  lat: number;
  lng: number;
  note?: string;
  createdAt: number;
}

/** A content-pack item living in the local community library. */
export interface LibraryItem {
  id?: number;
  type: 'learning' | 'nature' | 'correction';
  title: string;
  body: string;
  source?: string;
  url?: string;
  license?: string;
  packName?: string;
  addedAt: number;
}

export interface Setting {
  key: string;
  value: unknown;
}

/** A local contribution proposal for The Commons (reviewed before it ships). */
export interface Contribution {
  id?: number;
  type: 'learning' | 'nature' | 'correction';
  title: string;
  body: string;
  source?: string;
  url?: string;
  license?: string;
  status: 'pending' | 'exported';
  /** Remote id once the author explicitly submitted it to the online commons. */
  remoteId?: string;
  createdAt: number;
}

export interface WellMeDump {
  version: number;
  exportedAt: string;
  moods: MoodRecord[];
  habits: Habit[];
  habitLogs: HabitLog[];
  journals: JournalEntry[];
  waterLogs: WaterLog[];
  meals: MealLog[];
  sleepLogs: SleepLog[];
  activities: ActivityLog[];
  natureLogs: NatureLog[];
  foods: FoodRecord[];
  exercises: ExerciseRecord[];
  settings: Setting[];
  contributions: Contribution[];
  places?: Place[];
  library?: LibraryItem[];
}

export class WellMeDB extends Dexie {
  moods!: Table<MoodRecord, number>;
  habits!: Table<Habit, number>;
  habitLogs!: Table<HabitLog, number>;
  journals!: Table<JournalEntry, number>;
  waterLogs!: Table<WaterLog, number>;
  meals!: Table<MealLog, number>;
  sleepLogs!: Table<SleepLog, number>;
  activities!: Table<ActivityLog, number>;
  natureLogs!: Table<NatureLog, number>;
  foods!: Table<FoodRecord, string>;
  exercises!: Table<ExerciseRecord, string>;
  settings!: Table<Setting, string>;
  contributions!: Table<Contribution, number>;
  places!: Table<Place, number>;
  library!: Table<LibraryItem, number>;

  constructor() {
    super('wellme');
    this.version(1).stores({
      moods: '++id, date, ts',
      habits: '++id, archived, createdAt',
      habitLogs: '++id, habitId, date, [habitId+date]',
      journals: '++id, date, ts',
      waterLogs: '++id, date, ts',
      meals: '++id, date, ts',
      sleepLogs: '++id, date, ts',
      activities: '++id, date, ts',
      natureLogs: '++id, activityId, date',
      settings: 'key',
    });
    this.version(2).stores({
      foods: 'id, category',
      exercises: 'id, category, difficulty',
    });
    this.version(3).stores({
      contributions: '++id, type, status, createdAt',
    });
    this.version(4).stores({
      places: '++id, createdAt',
      library: '++id, title',
    });
  }
}

export const db = new WellMeDB();

/**
 * Populate the offline food & exercise library from the bundled open datasets.
 * Idempotent: only seeds a table when it is empty, so user data is never
 * overwritten and re-runs are safe. Designed to be called once on app start.
 */
export async function seedLibraryIfEmpty(): Promise<void> {
  const [foodCount, exerciseCount] = await Promise.all([
    db.foods.count(),
    db.exercises.count(),
  ]);
  await Promise.all([
    foodCount === 0 ? db.foods.bulkPut(FOODS) : Promise.resolve(),
    exerciseCount === 0 ? db.exercises.bulkPut(EXERCISES) : Promise.resolve(),
  ]);
}

export async function exportData(): Promise<WellMeDump> {
  const [
    moods,
    habits,
    habitLogs,
    journals,
    waterLogs,
    meals,
    sleepLogs,
    activities,
    natureLogs,
    foods,
    exercises,
    settings,
    contributions,
    places,
    library,
  ] = await Promise.all([
    db.moods.toArray(),
    db.habits.toArray(),
    db.habitLogs.toArray(),
    db.journals.toArray(),
    db.waterLogs.toArray(),
    db.meals.toArray(),
    db.sleepLogs.toArray(),
    db.activities.toArray(),
    db.natureLogs.toArray(),
    db.foods.toArray(),
    db.exercises.toArray(),
    db.settings.toArray(),
    db.contributions.toArray(),
    db.places.toArray(),
    db.library.toArray(),
  ]);
  return {
    version: 4,
    exportedAt: new Date().toISOString(),
    moods,
    habits,
    habitLogs,
    journals,
    waterLogs,
    meals,
    sleepLogs,
    activities,
    natureLogs,
    foods,
    exercises,
    settings,
    contributions,
    places,
    library,
  };
}

export async function importData(dump: WellMeDump): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.moods,
      db.habits,
      db.habitLogs,
      db.journals,
      db.waterLogs,
      db.meals,
      db.sleepLogs,
      db.activities,
      db.natureLogs,
      db.foods,
      db.exercises,
      db.settings,
      db.contributions,
      db.places,
      db.library,
    ],
    async () => {
      await Promise.all([
        db.moods.clear(),
        db.habits.clear(),
        db.habitLogs.clear(),
        db.journals.clear(),
        db.waterLogs.clear(),
        db.meals.clear(),
        db.sleepLogs.clear(),
        db.activities.clear(),
        db.natureLogs.clear(),
        db.foods.clear(),
        db.exercises.clear(),
        db.settings.clear(),
        db.contributions.clear(),
        db.places.clear(),
        db.library.clear(),
      ]);
      await db.moods.bulkPut(dump.moods ?? []);
      await db.habits.bulkPut(dump.habits ?? []);
      await db.habitLogs.bulkPut(dump.habitLogs ?? []);
      await db.journals.bulkPut(dump.journals ?? []);
      await db.waterLogs.bulkPut(dump.waterLogs ?? []);
      await db.meals.bulkPut(dump.meals ?? []);
      await db.sleepLogs.bulkPut(dump.sleepLogs ?? []);
      await db.activities.bulkPut(dump.activities ?? []);
      await db.natureLogs.bulkPut(dump.natureLogs ?? []);
      await db.foods.bulkPut(dump.foods ?? []);
      await db.exercises.bulkPut(dump.exercises ?? []);
      await db.settings.bulkPut(dump.settings ?? []);
      await db.contributions.bulkPut(dump.contributions ?? []);
      await db.places.bulkPut(dump.places ?? []);
      await db.library.bulkPut(dump.library ?? []);
    },
  );
}

export async function clearAll(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.moods,
      db.habits,
      db.habitLogs,
      db.journals,
      db.waterLogs,
      db.meals,
      db.sleepLogs,
      db.activities,
      db.natureLogs,
      db.foods,
      db.exercises,
      db.settings,
      db.contributions,
      db.places,
      db.library,
    ],
    async () => {
      await Promise.all([
        db.moods.clear(),
        db.habits.clear(),
        db.habitLogs.clear(),
        db.journals.clear(),
        db.waterLogs.clear(),
        db.meals.clear(),
        db.sleepLogs.clear(),
        db.activities.clear(),
        db.natureLogs.clear(),
        db.foods.clear(),
        db.exercises.clear(),
        db.settings.clear(),
        db.contributions.clear(),
        db.places.clear(),
        db.library.clear(),
      ]);
    },
  );
}

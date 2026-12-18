// Offline library export / import helpers for I'm Alive.
//
// The bundled food & exercise reference lives in IndexedDB. Users can export it
// as JSON (e.g. to add the *full* USDA FoodData Central or MoveKit datasets by
// hand) and re-import a validated copy. No network is required.

import type { FoodRecord } from './datasets/foods';
import type { ExerciseRecord } from './datasets/exercises';

export interface LibraryBundle {
  format: 'im-alive-library';
  version: 1;
  exportedAt: string;
  foods: FoodRecord[];
  exercises: ExerciseRecord[];
}

export function toLibraryJSON(
  foods: FoodRecord[],
  exercises: ExerciseRecord[],
): string {
  const bundle: LibraryBundle = {
    format: 'im-alive-library',
    version: 1,
    exportedAt: new Date().toISOString(),
    foods,
    exercises,
  };
  return JSON.stringify(bundle, null, 2);
}

function isFood(v: unknown): v is FoodRecord {
  if (typeof v !== 'object' || v === null) return false;
  const f = v as Record<string, unknown>;
  return (
    typeof f.id === 'string' &&
    typeof f.name === 'string' &&
    typeof f.category === 'string' &&
    typeof f.energyKcal === 'number' &&
    typeof f.proteinG === 'number' &&
    typeof f.fatG === 'number' &&
    typeof f.carbG === 'number' &&
    typeof f.fiberG === 'number'
  );
}

function isExercise(v: unknown): v is ExerciseRecord {
  if (typeof v !== 'object' || v === null) return false;
  const e = v as Record<string, unknown>;
  return (
    typeof e.id === 'string' &&
    typeof e.name === 'string' &&
    typeof e.category === 'string' &&
    typeof e.difficulty === 'string' &&
    Array.isArray(e.muscleGroups) &&
    e.equipment === 'bodyweight' &&
    typeof e.durationMin === 'number' &&
    Array.isArray(e.instructions) &&
    e.instructions.length > 0
  );
}

export function parseLibraryJSON(text: string): LibraryBundle {
  const data = JSON.parse(text) as Partial<LibraryBundle>;
  if (data.format !== 'im-alive-library') {
    throw new Error('Not an I’m Alive library file.');
  }
  if (!Array.isArray(data.foods) || !Array.isArray(data.exercises)) {
    throw new Error('Library file is missing foods or exercises.');
  }
  const foods = data.foods.filter(isFood);
  const exercises = data.exercises.filter(isExercise);
  if (foods.length === 0 && exercises.length === 0) {
    throw new Error('Library file contained no valid entries.');
  }
  return {
    format: 'im-alive-library',
    version: 1,
    exportedAt: data.exportedAt ?? new Date().toISOString(),
    foods,
    exercises,
  };
}

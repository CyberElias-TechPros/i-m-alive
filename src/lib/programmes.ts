// Custom programme builder (local-first).
//
// Users compose their own self-paced wellness programmes; they are stored in the
// on-device settings table — no account, no server. Pure validation lives here so
// it can be unit-tested.

import { db } from '../db/database';

export interface CustomModule {
  id: string;
  title: string;
}

export interface CustomProgramme {
  id: string;
  title: string;
  description: string;
  modules: CustomModule[];
}

const KEY = 'customProgrammes';

/** Parses one module per line; returns [] when no non-empty lines exist. */
export function parseModules(text: string): CustomModule[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((title, i) => ({ id: `m${i + 1}`, title }));
}

export function validateProgramme(title: string, modules: CustomModule[]): void {
  if (!title.trim()) throw new Error('A programme needs a title.');
  if (modules.length === 0) {
    throw new Error('Add at least one module (one per line).');
  }
  if (modules.some((m) => !m.title.trim())) {
    throw new Error('Module titles cannot be empty.');
  }
}

export async function getCustomProgrammes(): Promise<CustomProgramme[]> {
  const rec = await db.settings.get(KEY);
  const list = rec?.value;
  return Array.isArray(list) ? (list as CustomProgramme[]) : [];
}

export async function saveCustomProgramme(
  title: string,
  description: string,
  moduleLines: string,
): Promise<CustomProgramme> {
  const modules = parseModules(moduleLines);
  validateProgramme(title, modules);
  const programme: CustomProgramme = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    description: description.trim(),
    modules,
  };
  const existing = await getCustomProgrammes();
  await db.settings.put({ key: KEY, value: [...existing, programme] });
  return programme;
}

export async function removeCustomProgramme(id: string): Promise<void> {
  const existing = await getCustomProgrammes();
  await db.settings.put({
    key: KEY,
    value: existing.filter((p) => p.id !== id),
  });
}

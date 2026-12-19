import { describe, it, expect, beforeEach } from 'vitest';
import { db, exportData, importData, clearAll } from './database';

describe('WellMe database', () => {
  beforeEach(async () => {
    await clearAll();
  });

  it('adds and reads a mood record', async () => {
    await db.moods.add({ date: '2024-01-01', ts: 1, score: 4 });
    const all = await db.moods.toArray();
    expect(all).toHaveLength(1);
    expect(all[0].score).toBe(4);
  });

  it('toggles a habit log', async () => {
    const habitId = await db.habits.add({
      name: 'Drink water',
      createdAt: Date.now(),
    });
    await db.habitLogs.add({ habitId, date: '2024-01-01', done: true });
    const logs = await db.habitLogs.where('habitId').equals(habitId).toArray();
    expect(logs).toHaveLength(1);
    expect(logs[0].done).toBe(true);
  });

  it('exports and re-imports data', async () => {
    await db.moods.add({ date: '2024-01-01', ts: 1, score: 5 });
    const dump = await exportData();
    expect(dump.moods).toHaveLength(1);

    await clearAll();
    expect(await db.moods.count()).toBe(0);

    await importData(dump);
    expect(await db.moods.count()).toBe(1);
    expect((await db.moods.toArray())[0].score).toBe(5);
  });

  it('clears all data', async () => {
    await db.journals.add({ date: '2024-01-01', ts: 1, body: 'hi' });
    await clearAll();
    expect(await db.journals.count()).toBe(0);
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import {
  parseModules,
  validateProgramme,
  getCustomProgrammes,
  saveCustomProgramme,
  removeCustomProgramme,
} from './programmes';
import { clearAll } from '../db/database';

describe('programme builder', () => {
  beforeEach(async () => {
    await clearAll();
  });

  it('parses one module per line and drops blanks', () => {
    const modules = parseModules('Walk daily\n\n  Stretch  \n\n');
    expect(modules).toHaveLength(2);
    expect(modules[0]).toEqual({ id: 'm1', title: 'Walk daily' });
    expect(modules[1].title).toBe('Stretch');
  });

  it('rejects a programme without a title', () => {
    expect(() => validateProgramme('  ', [{ id: 'm1', title: 'x' }])).toThrow();
  });

  it('rejects a programme without modules', () => {
    expect(() => validateProgramme('My plan', [])).toThrow();
  });

  it('saves, lists and removes a custom programme', async () => {
    const p = await saveCustomProgramme(
      'Gentle mornings',
      'Start the day outside.',
      'Sunlight walk\nNo phone for 30 min',
    );
    expect(p.modules).toHaveLength(2);
    const list = await getCustomProgrammes();
    expect(list).toHaveLength(1);
    expect(list[0].title).toBe('Gentle mornings');

    await removeCustomProgramme(p.id);
    expect(await getCustomProgrammes()).toHaveLength(0);
  });

  it('keeps custom programmes independent of each other', async () => {
    await saveCustomProgramme('A', '', 'One');
    await saveCustomProgramme('B', '', 'One\nTwo');
    const list = await getCustomProgrammes();
    expect(list.map((p) => p.title)).toEqual(['A', 'B']);
  });
});

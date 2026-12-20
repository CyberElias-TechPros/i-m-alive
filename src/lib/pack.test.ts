import { describe, it, expect } from 'vitest';
import {
  toContentPack,
  parseContentPack,
  mergePackItems,
  packKey,
  isValidPackItem,
  PACK_FORMAT,
  PACK_VERSION,
  type PackItem,
} from './pack';

const ITEM: PackItem = {
  type: 'learning',
  title: 'Forest bathing',
  body: 'Slow time in trees lowers stress markers.',
  source: 'open-access study',
};

describe('content pack round-trip', () => {
  it('serialises and parses back identically', () => {
    const text = toContentPack('Approved batch', [ITEM]);
    const { pack, items } = parseContentPack(text);
    expect(pack.format).toBe(PACK_FORMAT);
    expect(pack.version).toBe(PACK_VERSION);
    expect(pack.name).toBe('Approved batch');
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe('Forest bathing');
  });

  it('rejects foreign JSON', () => {
    expect(() => parseContentPack('{"hello":1}')).toThrow(/content pack/i);
    expect(() => parseContentPack('not json')).toThrow(/JSON/i);
  });

  it('rejects packs from a newer app version', () => {
    const text = JSON.stringify({
      format: PACK_FORMAT,
      version: PACK_VERSION + 1,
      name: 'future',
      createdAt: new Date().toISOString(),
      items: [ITEM],
    });
    expect(() => parseContentPack(text)).toThrow(/newer version/i);
  });

  it('drops invalid items but keeps valid ones', () => {
    const text = JSON.stringify({
      format: PACK_FORMAT,
      version: 1,
      name: 'mixed',
      createdAt: new Date().toISOString(),
      items: [ITEM, { type: 'spam', title: '', body: '' }],
    });
    const { items } = parseContentPack(text);
    expect(items).toHaveLength(1);
  });
});

describe('mergePackItems', () => {
  it('adds only genuinely new items', () => {
    const existing = [{ title: 'Forest bathing', body: ITEM.body }];
    const result = mergePackItems(existing, [
      ITEM,
      { ...ITEM, title: 'Blue spaces' },
    ]);
    expect(result.added).toHaveLength(1);
    expect(result.added[0].title).toBe('Blue spaces');
    expect(result.duplicates).toBe(1);
  });

  it('de-duplicates within the incoming pack itself', () => {
    const result = mergePackItems([], [ITEM, { ...ITEM }]);
    expect(result.added).toHaveLength(1);
    expect(result.duplicates).toBe(1);
  });

  it('normalises case and whitespace for the duplicate key', () => {
    expect(packKey({ title: '  Forest Bathing ', body: ITEM.body })).toBe(
      packKey({ title: 'forest bathing', body: ` ${ITEM.body}` }),
    );
  });
});

describe('isValidPackItem', () => {
  it('requires type, title and body', () => {
    expect(isValidPackItem(ITEM)).toBe(true);
    expect(isValidPackItem({ ...ITEM, type: 'news' })).toBe(false);
    expect(isValidPackItem({ ...ITEM, title: '  ' })).toBe(false);
    expect(isValidPackItem(null)).toBe(false);
  });
});

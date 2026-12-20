// Content packs (Phase 5): a versioned, portable JSON format for shipping
// curated community content — reviewers export approved contributions as a
// pack, anyone imports a pack into their local library.
//
// Pure and testable: no DB, no network. Rules:
//   * format + version are validated on import (foreign files rejected);
//   * import merges with de-duplication (same title+body = already present);
//   * packs are additive — importing never deletes local library items.

import type { LibraryItem } from '../db/database';

export const PACK_FORMAT = 'im-alive-content-pack' as const;
export const PACK_VERSION = 1 as const;

export interface PackItem {
  type: 'learning' | 'nature' | 'correction';
  title: string;
  body: string;
  source?: string;
  url?: string;
  license?: string;
}

export interface ContentPack {
  format: typeof PACK_FORMAT;
  version: number;
  name: string;
  createdAt: string;
  items: PackItem[];
}

const VALID_TYPES = new Set(['learning', 'nature', 'correction']);

export function packKey(item: Pick<PackItem, 'title' | 'body'>): string {
  return `${item.title.trim().toLowerCase()}::${item.body.trim().toLowerCase()}`;
}

export function isValidPackItem(value: unknown): value is PackItem {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    VALID_TYPES.has(v.type as string) &&
    typeof v.title === 'string' &&
    v.title.trim().length > 0 &&
    typeof v.body === 'string' &&
    v.body.trim().length > 0
  );
}

/** Serialises items into a versioned pack document. */
export function toContentPack(name: string, items: PackItem[]): string {
  const pack: ContentPack = {
    format: PACK_FORMAT,
    version: PACK_VERSION,
    name: name.trim() || 'Untitled pack',
    createdAt: new Date().toISOString(),
    items: items.map((i) => ({
      type: i.type,
      title: i.title.trim(),
      body: i.body.trim(),
      ...(i.source ? { source: i.source } : {}),
      ...(i.url ? { url: i.url } : {}),
      ...(i.license ? { license: i.license } : {}),
    })),
  };
  return JSON.stringify(pack, null, 2);
}

export interface ParsedPack {
  pack: ContentPack;
  items: PackItem[];
}

/**
 * Parses and validates a pack document. Throws with a clear message on any
 * foreign, corrupt or future-incompatible file.
 */
export function parseContentPack(text: string): ParsedPack {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Not valid JSON.');
  }
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    (parsed as ContentPack).format !== PACK_FORMAT
  ) {
    throw new Error('Not an I’m Alive content pack.');
  }
  const raw = parsed as ContentPack;
  if (typeof raw.version !== 'number' || raw.version < 1) {
    throw new Error('Content pack has no valid version.');
  }
  if (raw.version > PACK_VERSION) {
    throw new Error(
      `This pack (v${raw.version}) needs a newer version of the app.`,
    );
  }
  if (!Array.isArray(raw.items)) {
    throw new Error('Content pack items list missing.');
  }
  const items = raw.items.filter(isValidPackItem);
  if (items.length === 0 && raw.items.length > 0) {
    throw new Error('No valid items found in the pack.');
  }
  return {
    pack: {
      ...raw,
      items,
      name: typeof raw.name === 'string' ? raw.name : 'Untitled pack',
      createdAt:
        typeof raw.createdAt === 'string'
          ? raw.createdAt
          : new Date().toISOString(),
    },
    items,
  };
}

export interface MergeResult {
  added: PackItem[];
  duplicates: number;
}

/** De-duplicating merge: only genuinely new items are returned. */
export function mergePackItems(
  existing: Pick<LibraryItem, 'title' | 'body'>[],
  incoming: PackItem[],
): MergeResult {
  const seen = new Set(existing.map(packKey));
  const added: PackItem[] = [];
  let duplicates = 0;
  for (const item of incoming) {
    const key = packKey(item);
    if (seen.has(key)) {
      duplicates += 1;
    } else {
      seen.add(key);
      added.push(item);
    }
  }
  return { added, duplicates };
}

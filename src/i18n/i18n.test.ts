import { describe, it, expect } from 'vitest';
import { LANGS, translate, translationKeys, hasTranslation, type Lang } from './index';
import { greeting } from '../lib/date';

// Regression guard: every language must cover every key. A missing key would
// silently fall back to English (acceptable for WIP locales, but this project
// ships full parity for all four UI languages — see ROADMAP.md).

describe('i18n parity', () => {
  const keys = translationKeys();

  it('has a non-trivial English reference dictionary', () => {
    expect(keys.length).toBeGreaterThanOrEqual(50);
  });

  it('registers exactly the languages the picker offers', () => {
    expect(LANGS.map((l) => l.code)).toEqual(['en', 'fr', 'de', 'es']);
  });

  for (const { code } of LANGS) {
    if (code === 'en') continue;
    it(`${code} defines every key (no silent English fallbacks)`, () => {
      const missing = keys.filter((k) => !hasTranslation(code as Lang, k));
      expect(missing).toEqual([]);
    });
  }

  it('falls back to English for unknown keys, then to the key itself', () => {
    expect(translate('de', 'no.such.key')).toBe('no.such.key');
  });

  it('greets in every language', () => {
    for (const { code } of LANGS) {
      const g = greeting(code as Lang);
      expect(g.length).toBeGreaterThan(0);
    }
    expect(greeting('fr')).toBe(greeting('fr')); // deterministic for a given hour
  });
});

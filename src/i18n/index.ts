// Minimal, dependency-free i18n for I'm Alive.
//
// The app is local-first and works fully in one language; this scaffold makes the
// UI translatable and persists the chosen language on-device. Strings are added
// incrementally — missing keys fall back to English. Content (learning items,
// datasets) is authored in English and localised later via the Commons.

import { useCallback, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';

export type Lang = 'en' | 'fr';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
];

type Dict = Record<string, string>;

const en: Dict = {
  'nav.myLife': 'My Life',
  'nav.nature': 'Nature & Environment',
  'nav.mind': 'Mind & Emotional',
  'nav.movement': 'Movement',
  'nav.learn': 'Learn & Discover',
  'nav.nutrition': 'Food & Nutrition',
  'nav.sleep': 'Rest & Sleep',
  'nav.garden': 'Grow & Garden',
  'nav.health': 'Health Education',
  'nav.commons': 'The Commons',
  'nav.habits': 'Habits & Routines',
  'nav.journal': 'Journal',
  'nav.programmes': 'Programmes',
  'nav.progress': 'Progress',
  'nav.settings': 'Settings',
  'app.gentleNudges': 'Gentle nudges',
  'app.recommended': 'Recommended for you',
  'app.openNature': 'Open Nature',
  'app.logMood': 'Log mood',
  'app.saveCheckIn': 'Save check-in',
  'app.skipToContent': 'Skip to content',
};

const fr: Dict = {
  'nav.myLife': 'Ma Vie',
  'nav.nature': 'Nature & Environnement',
  'nav.mind': 'Esprit & Émotions',
  'nav.movement': 'Mouvement',
  'nav.learn': 'Apprendre & Découvrir',
  'nav.nutrition': 'Alimentation & Nutrition',
  'nav.sleep': 'Repos & Sommeil',
  'nav.garden': 'Jardiner & Cultiver',
  'nav.health': 'Éducation à la Santé',
  'nav.commons': 'Le Communs',
  'nav.habits': 'Habitudes & Routines',
  'nav.journal': 'Journal',
  'nav.programmes': 'Programmes',
  'nav.progress': 'Progrès',
  'nav.settings': 'Paramètres',
  'app.gentleNudges': 'Douces incitations',
  'app.recommended': 'Recommandé pour vous',
  'app.openNature': 'Ouvrir Nature',
  'app.logMood': 'Noter l’humeur',
  'app.saveCheckIn': 'Enregistrer',
  'app.skipToContent': 'Aller au contenu',
};

const DICTS: Record<Lang, Dict> = { en, fr };

export function translate(lang: Lang, key: string): string {
  return DICTS[lang][key] ?? DICTS.en[key] ?? key;
}

export async function getLang(): Promise<Lang> {
  const rec = await db.settings.get('lang');
  return rec?.value === 'fr' ? 'fr' : 'en';
}

export async function setLang(lang: Lang): Promise<void> {
  await db.settings.put({ key: 'lang', value: lang });
}

/** Reactive language: reads/writes the persisted language on-device. */
export function useLanguage(): [Lang, (l: Lang) => void] {
  const lang =
    useLiveQuery(
      () => db.settings.get('lang').then((r) => (r?.value === 'fr' ? 'fr' : 'en')),
      [],
      'en' as Lang,
    ) ?? 'en';
  // Keep the document language in sync so screen readers pronounce content
  // correctly (accessibility).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const set = useCallback((l: Lang) => {
    void setLang(l);
  }, []);
  return [lang, set];
}

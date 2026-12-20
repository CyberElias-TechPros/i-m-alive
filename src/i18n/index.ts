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
  'nav.review': 'Review & Moderation',
  'nav.settings': 'Settings',
  'app.gentleNudges': 'Gentle nudges',
  'app.recommended': 'Recommended for you',
  'app.openNature': 'Open Nature',
  'app.logMood': 'Log mood',
  'app.saveCheckIn': 'Save check-in',
  'app.skipToContent': 'Skip to content',
  'page.dashboard.subtitle': 'Live well. Understand life. Reconnect with nature.',
  'page.commons.title': 'The Commons',
  'page.commons.subtitle': 'Community, contribution and the open project',
  'page.garden.title': 'Grow & Garden',
  'page.garden.subtitle': 'Home gardening, soil, composting and food growing',
  'page.habits.title': 'Habits',
  'page.habits.subtitle': 'Build gentle daily routines',
  'page.health.title': 'Health Education',
  'page.health.subtitle': 'Nature-based wellness knowledge — education, not treatment',
  'page.journal.title': 'Journal',
  'page.journal.subtitle': 'Private reflections, stored only on this device',
  'page.learn.title': 'Learn & Discover',
  'page.learn.subtitle': 'Open-access wellness, the nature-based way',
  'page.mood.title': 'Mind & Mood',
  'page.mood.subtitle': 'Check in with how you feel',
  'page.movement.title': 'Movement',
  'page.movement.subtitle': 'Stay active your way',
  'page.nature.title': 'Nature',
  'page.nature.subtitle': 'Outdoor activities & challenges',
  'page.nutrition.title': 'Nutrition',
  'page.nutrition.subtitle': 'Hydration & meals',
  'page.programmes.title': 'Programmes',
  'page.programmes.subtitle': 'Structured, self-paced wellness plans',
  'page.progress.title': 'Progress',
  'page.progress.subtitle': 'Your trends over time',
  'page.review.title': 'Review & Moderation',
  'page.review.subtitle': 'Approve contributions, moderate discussion, manage roles',
  'page.settings.title': 'Settings',
  'page.settings.subtitle': 'Your data, your device',
  'page.sleep.title': 'Sleep',
  'page.sleep.subtitle': 'Rest & recovery',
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
  'nav.review': 'Revue & Modération',
  'nav.settings': 'Paramètres',
  'app.gentleNudges': 'Douces incitations',
  'app.recommended': 'Recommandé pour vous',
  'app.openNature': 'Ouvrir Nature',
  'app.logMood': 'Noter l’humeur',
  'app.saveCheckIn': 'Enregistrer',
  'app.skipToContent': 'Aller au contenu',
  'page.dashboard.subtitle': 'Vivez bien. Comprenez la vie. Retrouvez la nature.',
  'page.commons.title': 'Le Communs',
  'page.commons.subtitle': 'Communauté, contributions et projet ouvert',
  'page.garden.title': 'Jardiner & Cultiver',
  'page.garden.subtitle': 'Jardinage, sol, compost et culture alimentaire',
  'page.habits.title': 'Habitudes',
  'page.habits.subtitle': 'Construisez des routines douces au quotidien',
  'page.health.title': 'Éducation à la Santé',
  'page.health.subtitle': 'Connaissances bien-être naturelles — éducation, pas traitement',
  'page.journal.title': 'Journal',
  'page.journal.subtitle': 'Réflexions privées, stockées sur cet appareil',
  'page.learn.title': 'Apprendre & Découvrir',
  'page.learn.subtitle': 'Bien-être en accès libre, version nature',
  'page.mood.title': 'Esprit & Humeur',
  'page.mood.subtitle': 'Prenez le pouls de votre humeur',
  'page.movement.title': 'Mouvement',
  'page.movement.subtitle': 'Bougez à votre manière',
  'page.nature.title': 'Nature',
  'page.nature.subtitle': 'Activités et défis de plein air',
  'page.nutrition.title': 'Alimentation',
  'page.nutrition.subtitle': 'Hydratation et repas',
  'page.programmes.title': 'Programmes',
  'page.programmes.subtitle': 'Plans structurés, à votre rythme',
  'page.progress.title': 'Progrès',
  'page.progress.subtitle': 'Vos tendances dans le temps',
  'page.review.title': 'Revue & Modération',
  'page.review.subtitle': 'Approuver les contributions, modérer la discussion, gérer les rôles',
  'page.settings.title': 'Paramètres',
  'page.settings.subtitle': 'Vos données, votre appareil',
  'page.sleep.title': 'Sommeil',
  'page.sleep.subtitle': 'Repos et récupération',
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

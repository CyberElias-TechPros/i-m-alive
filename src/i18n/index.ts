// Minimal, dependency-free i18n for I'm Alive.
//
// The app is local-first and works fully in one language; this scaffold makes the
// UI translatable and persists the chosen language on-device. Strings are added
// incrementally — missing keys fall back to English. Content (learning items,
// datasets) is authored in English and localised later via the Commons.

import { useCallback, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';

export type Lang = 'en' | 'fr' | 'de' | 'es';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
];

function isLang(value: unknown): value is Lang {
  return LANGS.some((l) => l.code === value);
}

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

const de: Dict = {
  'nav.myLife': 'Mein Leben',
  'nav.nature': 'Natur & Umwelt',
  'nav.mind': 'Geist & Emotionen',
  'nav.movement': 'Bewegung',
  'nav.learn': 'Lernen & Entdecken',
  'nav.nutrition': 'Essen & Ernährung',
  'nav.sleep': 'Ruhe & Schlaf',
  'nav.garden': 'Gärtnern & Anbauen',
  'nav.health': 'Gesundheitsbildung',
  'nav.commons': 'Gemeingut',
  'nav.habits': 'Gewohnheiten & Routinen',
  'nav.journal': 'Tagebuch',
  'nav.programmes': 'Programme',
  'nav.progress': 'Fortschritt',
  'nav.review': 'Prüfung & Moderation',
  'nav.settings': 'Einstellungen',
  'app.gentleNudges': 'Sanfte Erinnerungen',
  'app.recommended': 'Für Sie empfohlen',
  'app.openNature': 'Natur öffnen',
  'app.logMood': 'Stimmung eintragen',
  'app.saveCheckIn': 'Eintrag speichern',
  'app.skipToContent': 'Zum Inhalt springen',
  'page.dashboard.subtitle':
    'Leben Sie gut. Verstehen Sie das Leben. Finden Sie zurück zur Natur.',
  'page.commons.title': 'Gemeingut',
  'page.commons.subtitle': 'Gemeinschaft, Beiträge und offenes Projekt',
  'page.garden.title': 'Gärtnern & Anbauen',
  'page.garden.subtitle': 'Hausgarten, Boden, Kompost und Anbau',
  'page.habits.title': 'Gewohnheiten',
  'page.habits.subtitle': 'Sanfte tägliche Routinen aufbauen',
  'page.health.title': 'Gesundheitsbildung',
  'page.health.subtitle':
    'Naturbasiertes Wellnesswissen — Bildung, keine Behandlung',
  'page.journal.title': 'Tagebuch',
  'page.journal.subtitle': 'Private Aufzeichnungen, nur auf diesem Gerät',
  'page.learn.title': 'Lernen & Entdecken',
  'page.learn.subtitle': 'Open-Access-Wellness, natürlich gedacht',
  'page.mood.title': 'Geist & Stimmung',
  'page.mood.subtitle': 'Wie fühlen Sie sich heute?',
  'page.movement.title': 'Bewegung',
  'page.movement.subtitle': 'Bewegen Sie sich auf Ihre Weise',
  'page.nature.title': 'Natur',
  'page.nature.subtitle': 'Aktivitäten und Herausforderungen im Freien',
  'page.nutrition.title': 'Ernährung',
  'page.nutrition.subtitle': 'Flüssigkeit & Mahlzeiten',
  'page.programmes.title': 'Programme',
  'page.programmes.subtitle': 'Strukturierte Wellness-Pläne in Ihrem Tempo',
  'page.progress.title': 'Fortschritt',
  'page.progress.subtitle': 'Ihre Trends im Zeitverlauf',
  'page.review.title': 'Prüfung & Moderation',
  'page.review.subtitle':
    'Beiträge prüfen, Diskussion moderieren, Rollen verwalten',
  'page.settings.title': 'Einstellungen',
  'page.settings.subtitle': 'Ihre Daten, Ihr Gerät',
  'page.sleep.title': 'Schlaf',
  'page.sleep.subtitle': 'Erholung & Regeneration',
};

const es: Dict = {
  'nav.myLife': 'Mi Vida',
  'nav.nature': 'Naturaleza y Entorno',
  'nav.mind': 'Mente y Emociones',
  'nav.movement': 'Movimiento',
  'nav.learn': 'Aprender y Descubrir',
  'nav.nutrition': 'Alimentación y Nutrición',
  'nav.sleep': 'Descanso y Sueño',
  'nav.garden': 'Cultivar y Jardinería',
  'nav.health': 'Educación en Salud',
  'nav.commons': 'El Común',
  'nav.habits': 'Hábitos y Rutinas',
  'nav.journal': 'Diario',
  'nav.programmes': 'Programas',
  'nav.progress': 'Progreso',
  'nav.review': 'Revisión y Moderación',
  'nav.settings': 'Ajustes',
  'app.gentleNudges': 'Suaves recordatorios',
  'app.recommended': 'Recomendado para ti',
  'app.openNature': 'Abrir Naturaleza',
  'app.logMood': 'Registrar ánimo',
  'app.saveCheckIn': 'Guardar registro',
  'app.skipToContent': 'Saltar al contenido',
  'page.dashboard.subtitle':
    'Vive bien. Comprende la vida. Reconéctate con la naturaleza.',
  'page.commons.title': 'El Común',
  'page.commons.subtitle': 'Comunidad, contribuciones y proyecto abierto',
  'page.garden.title': 'Cultivar y Jardinería',
  'page.garden.subtitle': 'Jardinería, suelo, compost y cultivo de alimentos',
  'page.habits.title': 'Hábitos',
  'page.habits.subtitle': 'Construye rutinas diarias suaves',
  'page.health.title': 'Educación en Salud',
  'page.health.subtitle':
    'Conocimiento de bienestar natural — educación, no tratamiento',
  'page.journal.title': 'Diario',
  'page.journal.subtitle': 'Reflexiones privadas, guardadas solo en este dispositivo',
  'page.learn.title': 'Aprender y Descubrir',
  'page.learn.subtitle': 'Bienestar de acceso abierto, al modo natural',
  'page.mood.title': 'Mente y Ánimo',
  'page.mood.subtitle': 'Date cuenta de cómo te sientes',
  'page.movement.title': 'Movimiento',
  'page.movement.subtitle': 'Muévete a tu manera',
  'page.nature.title': 'Naturaleza',
  'page.nature.subtitle': 'Actividades y retos al aire libre',
  'page.nutrition.title': 'Nutrición',
  'page.nutrition.subtitle': 'Hidratación y comidas',
  'page.programmes.title': 'Programas',
  'page.programmes.subtitle': 'Planes de bienestar estructurados, a tu ritmo',
  'page.progress.title': 'Progreso',
  'page.progress.subtitle': 'Tus tendencias a lo largo del tiempo',
  'page.review.title': 'Revisión y Moderación',
  'page.review.subtitle':
    'Aprobar contribuciones, moderar la discusión, gestionar roles',
  'page.settings.title': 'Ajustes',
  'page.settings.subtitle': 'Tus datos, tu dispositivo',
  'page.sleep.title': 'Sueño',
  'page.sleep.subtitle': 'Descanso y recuperación',
};

const DICTS: Record<Lang, Dict> = { en, fr, de, es };

export function translate(lang: Lang, key: string): string {
  return DICTS[lang][key] ?? DICTS.en[key] ?? key;
}

/** All translation keys defined by the English reference dictionary. */
export function translationKeys(): string[] {
  return Object.keys(en);
}

/** True when the language's own dictionary defines the key (no en fallback). */
export function hasTranslation(lang: Lang, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(DICTS[lang], key);
}

export async function getLang(): Promise<Lang> {
  const rec = await db.settings.get('lang');
  return isLang(rec?.value) ? rec.value : 'en';
}

export async function setLang(lang: Lang): Promise<void> {
  await db.settings.put({ key: 'lang', value: lang });
}

/** Reactive language: reads/writes the persisted language on-device. */
export function useLanguage(): [Lang, (l: Lang) => void] {
  const lang =
    useLiveQuery(
      () =>
        db.settings
          .get('lang')
          .then((r) => (isLang(r?.value) ? r.value : 'en')),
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

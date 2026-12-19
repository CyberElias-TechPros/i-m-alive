// The I'm Alive gentle-nudge rules engine.
//
// A small, deterministic, local-first engine: it reads the day's wellness state
// and returns a short, prioritised list of kind, non-coercive suggestions.
// There is no AI call, no network, no tracking — only the user's own data.
//
// The headline rule (from the product vision): when mood is low, or no outdoor
// time has been logged recently, suggest a nature moment. Everything else is
// gentle reinforcement around movement, hydration, reflection and rest.

export type SuggestionDomain =
  | 'Mind'
  | 'Nature'
  | 'Movement'
  | 'Nutrition'
  | 'Sleep';

export interface Suggestion {
  id: string;
  title: string;
  detail: string;
  domain: SuggestionDomain;
  /** Higher = more important. Used to rank which few to show. */
  priority: number;
  cta?: { label: string; path: string };
}

export interface SuggestionState {
  /** Today's mood score 1..5, if logged. */
  todaysMoodScore?: number;
  hasMoodToday: boolean;
  /** Count of nature/outdoor moments logged in the last 2 days. */
  natureCountLast2Days: number;
  /** Count of movement/activity entries logged today. */
  activityCountToday: number;
  /** Total water logged today, in ml. */
  waterMlToday: number;
  /** Count of journal entries in the last 3 days. */
  journalCountLast3Days: number;
  /** Quality of the most recent sleep log, 1..5, if any. */
  lastSleepQuality?: number;
  /** Current hour of day, 0..23 (for time-aware nudges). */
  hour: number;
}

const NATURE_CTA = { label: 'Open Nature', path: '/nature' };

/**
 * Pure evaluator. Given a wellness snapshot, return at most `limit` suggestions,
 * highest priority first. Deterministic and side-effect free so it is trivially
 * testable.
 */
export function evaluateSuggestions(
  s: SuggestionState,
  limit = 3,
): Suggestion[] {
  const out: Suggestion[] = [];

  // 1) Mood: missing or low -> the headline nature-moment nudge.
  if (!s.hasMoodToday) {
    out.push({
      id: 'mood-missing',
      title: 'Check in with yourself',
      detail:
        'Naming how you feel is the first gentle step. Afterwards, a few minutes outside can help.',
      domain: 'Mind',
      priority: 90,
      cta: { label: 'Log mood', path: '/mood' },
    });
  } else if (s.todaysMoodScore !== undefined && s.todaysMoodScore <= 2) {
    out.push({
      id: 'mood-low',
      title: 'A nature moment can lift your mood',
      detail:
        'You’ve been feeling low. Stepping outside for five minutes is one of the gentlest ways to reset.',
      domain: 'Nature',
      priority: 95,
      cta: NATURE_CTA,
    });
  }

  // 2) No outdoor / nature time recently -> suggest a mindful pause outside.
  if (s.natureCountLast2Days === 0) {
    out.push({
      id: 'no-nature',
      title: 'Step outside for five minutes',
      detail:
        'No nature moments logged in the last two days. A short, mindful pause outdoors can lower stress.',
      domain: 'Nature',
      priority: 80,
      cta: NATURE_CTA,
    });
  }

  // 3) Little movement today -> gentle movement, ideally outdoors.
  if (s.activityCountToday === 0) {
    out.push({
      id: 'no-move',
      title: 'Move a little — ideally outdoors',
      detail:
        'No movement logged today. A gentle walk, even better in green space, supports mood and energy.',
      domain: 'Movement',
      priority: 70,
      cta: { label: 'Open Movement', path: '/movement' },
    });
  }

  // 4) Low hydration (only nudge after the morning, to avoid noise).
  if (s.waterMlToday < 1000 && s.hour >= 10) {
    out.push({
      id: 'low-water',
      title: 'Have a glass of water',
      detail: `You’ve logged ${s.waterMlToday} ml today. A glass now helps energy and focus.`,
      domain: 'Nutrition',
      priority: 50,
      cta: { label: 'Log water', path: '/nutrition' },
    });
  }

  // 5) No reflection lately -> journaling nudge.
  if (s.journalCountLast3Days === 0) {
    out.push({
      id: 'no-journal',
      title: 'Jot a few lines',
      detail:
        'No reflections in the last three days. A short note can help you notice what’s helping.',
      domain: 'Mind',
      priority: 40,
      cta: { label: 'Open Journal', path: '/journal' },
    });
  }

  // 6) Poor recent sleep -> protect tonight's wind-down.
  if (s.lastSleepQuality !== undefined && s.lastSleepQuality <= 2) {
    out.push({
      id: 'poor-sleep',
      title: 'Protect a calm wind-down tonight',
      detail:
        'Your last sleep was rough. A screen-free, nature-paced wind-down can help you recover.',
      domain: 'Sleep',
      priority: 45,
      cta: { label: 'Sleep tips', path: '/sleep' },
    });
  }

  return out.sort((a, b) => b.priority - a.priority).slice(0, limit);
}

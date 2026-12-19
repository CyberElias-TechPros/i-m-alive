// Personalised recommendations for I'm Alive.
//
// Builds on the same local wellness snapshot the rules engine uses, but instead
// of nudges it surfaces *content* the user can explore right now: a nature
// activity, an open-access learning item, and a programme. Everything is derived
// from the user's own data plus the bundled open-content — no network, no AI.

import type { SuggestionState } from './rules';
import {
  NATURE_ACTIVITIES,
  LEARNING_ITEMS,
  PROGRAMMES,
  type NatureActivity,
  type LearningItem,
  type Programme,
} from './content';

export interface Recommendations {
  nature: NatureActivity[];
  learning: LearningItem[];
  programme?: Programme;
}

function uniqById<T extends { id: string }>(arr: T[]): T[] {
  return Array.from(new Map(arr.map((x) => [x.id, x])).values());
}

export function recommendContent(s: SuggestionState): Recommendations {
  const nature: NatureActivity[] = [];
  const learning: LearningItem[] = [];
  let programme: Programme | undefined;

  const lowMood =
    !s.hasMoodToday ||
    (s.todaysMoodScore !== undefined && s.todaysMoodScore <= 2);

  // Mood / nature connection drives the core recommendation.
  if (lowMood || s.natureCountLast2Days === 0) {
    nature.push(...NATURE_ACTIVITIES.slice(0, 2));
    learning.push(
      ...LEARNING_ITEMS.filter(
        (l) => l.topic === 'Mind' || l.topic === 'Nature',
      ).slice(0, 2),
    );
    programme = PROGRAMMES.find((p) => p.id === 'prog-30-wild');
  }

  if (s.waterMlToday < 1000) {
    learning.push(
      ...LEARNING_ITEMS.filter((l) => l.topic === 'Nutrition').slice(0, 1),
    );
  }

  if (s.activityCountToday === 0) {
    learning.push(
      ...LEARNING_ITEMS.filter((l) => l.topic === 'Movement').slice(0, 1),
    );
    nature.push(
      ...NATURE_ACTIVITIES.filter((a) => a.category === 'Movement').slice(0, 1),
    );
    if (!programme) programme = PROGRAMMES.find((p) => p.id === 'prog-ground-move');
  }

  if (s.lastSleepQuality !== undefined && s.lastSleepQuality <= 2) {
    learning.push(
      ...LEARNING_ITEMS.filter((l) => l.topic === 'Sleep').slice(0, 1),
    );
    if (!programme) programme = PROGRAMMES.find((p) => p.id === 'prog-rest-sky');
  }

  // Always return something useful, even on a good day.
  if (nature.length === 0) nature.push(...NATURE_ACTIVITIES.slice(0, 1));
  if (learning.length === 0) learning.push(...LEARNING_ITEMS.slice(0, 1));
  if (!programme) programme = PROGRAMMES[0];

  return {
    nature: uniqById(nature),
    learning: uniqById(learning),
    programme,
  };
}

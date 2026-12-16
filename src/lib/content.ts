// Curated, locally-bundled wellness content. Per the WellMe blueprint this is
// "curated local content" — no external API, no network dependency, fully
// offline. Sources referenced are open-access (WHO, NICE, Cochrane, etc.).

export interface NatureActivity {
  id: string;
  title: string;
  description: string;
  category: 'Mindful' | 'Movement' | 'Observation' | 'Connection';
  durationMin: number;
}

export const NATURE_ACTIVITIES: NatureActivity[] = [
  {
    id: 'nat-forest-bath',
    title: 'Five-minute forest bath',
    description:
      'Step outside, slow your breathing, and notice three things you can see, hear and smell in nature.',
    category: 'Mindful',
    durationMin: 5,
  },
  {
    id: 'nat-walk',
    title: 'A gentle 20-minute walk',
    description:
      'Walk at a comfortable pace somewhere green. Let your thoughts wander without judgement.',
    category: 'Movement',
    durationMin: 20,
  },
  {
    id: 'nat-bird',
    title: 'Bird song listening',
    description:
      'Sit quietly for ten minutes and count how many different bird calls you can hear.',
    category: 'Observation',
    durationMin: 10,
  },
  {
    id: 'nat-garden',
    title: 'Tend a plant',
    description:
      'Water, prune or simply observe a plant. Notice its colour, texture and growth.',
    category: 'Connection',
    durationMin: 10,
  },
  {
    id: 'nat-sun',
    title: 'Morning sunlight',
    description:
      'Spend a few minutes outside soon after waking to help regulate your body clock.',
    category: 'Mindful',
    durationMin: 5,
  },
  {
    id: 'nat-cloud',
    title: 'Cloud watching',
    description:
      'Lie back and watch the clouds drift. A simple, grounding way to pause.',
    category: 'Observation',
    durationMin: 10,
  },
  {
    id: 'nat-park',
    title: 'Park bench reset',
    description:
      'Find a bench in a park, put your phone away, and just be for fifteen minutes.',
    category: 'Mindful',
    durationMin: 15,
  },
  {
    id: 'nat-photo',
    title: 'Nature photo walk',
    description:
      'Take a short walk and photograph anything in nature that catches your eye.',
    category: 'Observation',
    durationMin: 20,
  },
];

export interface LearningItem {
  id: string;
  title: string;
  source: string;
  summary: string;
  topic: 'Movement' | 'Nutrition' | 'Sleep' | 'Mind' | 'Nature';
}

export const LEARNING_ITEMS: LearningItem[] = [
  {
    id: 'learn-who-activity',
    title: 'WHO physical activity guidelines',
    source: 'World Health Organization (open-access)',
    summary:
      'Recommendations for safe weekly activity across populations, including older adults and those with chronic conditions.',
    topic: 'Movement',
  },
  {
    id: 'learn-nice-sleep',
    title: 'NICE guidance on sleep problems',
    source: 'National Institute for Health and Care Excellence',
    summary:
      'Evidence-informed, non-pharmacological approaches to improving sleep hygiene and routine.',
    topic: 'Sleep',
  },
  {
    id: 'learn-cochrane-mindful',
    title: 'Cochrane: mindfulness for wellbeing',
    source: 'Cochrane Library (open-access reviews)',
    summary:
      'Systematic reviews examining the effects of mindfulness-based interventions on mental wellbeing.',
    topic: 'Mind',
  },
  {
    id: 'learn-who-selfcare',
    title: 'WHO self-care interventions',
    source: 'World Health Organization',
    summary:
      'Guidance on responsible self-care and when to seek professional support.',
    topic: 'Mind',
  },
  {
    id: 'learn-medline-hydration',
    title: 'MedlinePlus: water and health',
    source: 'U.S. National Library of Medicine',
    summary:
      'Plain-language information on hydration, thirst and daily fluid needs.',
    topic: 'Nutrition',
  },
  {
    id: 'learn-nature-mental',
    title: 'Nature contact and mental health',
    source: 'Open-access research summaries',
    summary:
      'How time in green and blue spaces is associated with lower stress and better mood.',
    topic: 'Nature',
  },
];

export interface ProgrammeModule {
  id: string;
  title: string;
}

export interface Programme {
  id: string;
  title: string;
  description: string;
  modules: ProgrammeModule[];
}

export const PROGRAMMES: Programme[] = [
  {
    id: 'prog-better-sleep',
    title: 'Seven nights of calmer sleep',
    description:
      'A gentle, week-long plan to build a steadier wind-down routine.',
    modules: [
      { id: 'm1', title: 'Set a consistent wake time' },
      { id: 'm2', title: 'Screen-free wind-down hour' },
      { id: 'm3', title: 'Morning sunlight' },
      { id: 'm4', title: 'Caffeine cut-off' },
      { id: 'm5', title: 'Bedroom reset' },
      { id: 'm6', title: 'Breathing before bed' },
      { id: 'm7', title: 'Reflect & adjust' },
    ],
  },
  {
    id: 'prog-move-more',
    title: 'Move a little, every day',
    description: 'Build a sustainable, low-pressure movement habit.',
    modules: [
      { id: 'm1', title: 'Find your why' },
      { id: 'm2', title: 'Pick a daily window' },
      { id: 'm3', title: 'Start with 10 minutes' },
      { id: 'm4', title: 'Add nature where you can' },
      { id: 'm5', title: 'Track without obsession' },
      { id: 'm6', title: 'Celebrate small wins' },
    ],
  },
  {
    id: 'prog-mindful',
    title: 'A calmer mind',
    description: 'Simple daily practices to lower everyday stress.',
    modules: [
      { id: 'm1', title: 'One mindful minute' },
      { id: 'm2', title: 'Name your feeling' },
      { id: 'm3', title: 'Gratitude note' },
      { id: 'm4', title: 'Body scan' },
      { id: 'm5', title: 'Digital pause' },
    ],
  },
];

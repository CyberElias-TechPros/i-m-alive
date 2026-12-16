// Curated, locally-bundled wellness content for WellMe.
//
// WellMe frames wellbeing holistically and through a *connection-with-nature*
// lens. This file is the "curated local content" layer from the blueprint:
// no external API, no network dependency, fully offline. Every learning item is
// original plain-language summarisation + a link to an open-access source, with
// its licence noted (see ATTRIBUTIONS.md). We never reproduce third-party text.

export type Topic =
  | 'Movement'
  | 'Nutrition'
  | 'Sleep'
  | 'Mind'
  | 'Nature'
  | 'Connection';

export interface NatureActivity {
  id: string;
  title: string;
  description: string;
  category: 'Mindful' | 'Movement' | 'Observation' | 'Connection' | 'Nourish';
  durationMin: number;
  benefit: string;
}

export const NATURE_ACTIVITIES: NatureActivity[] = [
  {
    id: 'nat-forest-bath',
    title: 'Five-minute forest bath',
    description:
      'Step outside, slow your breathing, and notice three things you can see, hear and smell in nature.',
    category: 'Mindful',
    durationMin: 5,
    benefit: 'Lowers stress and anchors attention to the present.',
  },
  {
    id: 'nat-walk',
    title: 'A gentle 20-minute walk',
    description:
      'Walk at a comfortable pace somewhere green. Let your thoughts wander without judgement.',
    category: 'Movement',
    durationMin: 20,
    benefit: 'Supports heart health and a steadier mood.',
  },
  {
    id: 'nat-bird',
    title: 'Bird-song listening',
    description:
      'Sit quietly for ten minutes and count how many different bird calls you can hear.',
    category: 'Observation',
    durationMin: 10,
    benefit: 'A simple, grounding attention practice.',
  },
  {
    id: 'nat-garden',
    title: 'Tend a plant',
    description:
      'Water, prune or simply observe a plant. Notice its colour, texture and growth.',
    category: 'Connection',
    durationMin: 10,
    benefit: 'Daily care for living things builds nurture and routine.',
  },
  {
    id: 'nat-sun',
    title: 'Morning sunlight',
    description:
      'Spend a few minutes outside soon after waking to help regulate your body clock.',
    category: 'Mindful',
    durationMin: 5,
    benefit: 'Helps set a healthy sleep–wake rhythm.',
  },
  {
    id: 'nat-cloud',
    title: 'Cloud watching',
    description:
      'Lie back and watch the clouds drift. A simple, grounding way to pause.',
    category: 'Observation',
    durationMin: 10,
    benefit: 'Invites stillness and a wider perspective.',
  },
  {
    id: 'nat-park',
    title: 'Park-bench reset',
    description:
      'Find a bench in a park, put your phone away, and just be for fifteen minutes.',
    category: 'Mindful',
    durationMin: 15,
    benefit: 'A micro-rest for an overloaded mind.',
  },
  {
    id: 'nat-photo',
    title: 'Nature photo walk',
    description:
      'Take a short walk and photograph anything in nature that catches your eye.',
    category: 'Observation',
    durationMin: 20,
    benefit: 'Trains noticing and gratitude.',
  },
  {
    id: 'nat-forage',
    title: 'Seasonal harvest note',
    description:
      'Notice what is in season where you live and add one seasonal plant food to a meal.',
    category: 'Nourish',
    durationMin: 10,
    benefit: 'Connects eating to the living landscape.',
  },
  {
    id: 'nat-water',
    title: 'Blue-space moment',
    description:
      'Spend time near water — a river, lake, coast or even rain — and watch it move.',
    category: 'Connection',
    durationMin: 15,
    benefit: 'Water settings are strongly linked to calm.',
  },
  {
    id: 'nat-barefoot',
    title: 'Grounding pause',
    description:
      'Stand barefoot on grass, soil or sand for a few minutes and feel the surface.',
    category: 'Connection',
    durationMin: 5,
    benefit: 'A bodily reminder that you are part of the earth.',
  },
  {
    id: 'nat-night',
    title: 'Night-sky wonder',
    description:
      'Step outside after dark, look up, and find one star or constellation.',
    category: 'Observation',
    durationMin: 10,
    benefit: 'Cultivates awe and a sense of scale.',
  },
];

export interface LearningItem {
  id: string;
  title: string;
  source: string;
  url?: string;
  license: string;
  summary: string;
  topic: Topic;
}

export const LEARNING_ITEMS: LearningItem[] = [
  {
    id: 'learn-who-activity',
    title: 'WHO guidelines on physical activity',
    source: 'World Health Organization (open-access)',
    url: 'https://www.who.int/publications/i/item/9789240015128',
    license: 'CC BY-NC-SA 3.0 IGO',
    summary:
      'Weekly activity recommendations across populations, including older adults, children and people with chronic conditions.',
    topic: 'Movement',
  },
  {
    id: 'learn-cdc-move',
    title: 'Physical activity for everyone',
    source: 'U.S. CDC (public domain)',
    url: 'https://www.cdc.gov/physicalactivity/index.html',
    license: 'U.S. public domain',
    summary:
      'Plain-language guidance on moving more and sitting less, with weekly targets.',
    topic: 'Movement',
  },
  {
    id: 'learn-nhs-move',
    title: 'Exercise — NHS healthy living',
    source: 'NHS (UK, open gov)',
    url: 'https://www.nhs.uk/live-well/exercise/',
    license: 'Open government / CC',
    summary:
      'Practical, free ideas for building everyday movement into a normal week.',
    topic: 'Movement',
  },
  {
    id: 'learn-medline-hydration',
    title: 'Water, hydration and health',
    source: 'MedlinePlus, U.S. National Library of Medicine',
    url: 'https://medlineplus.gov/waterandhealth.html',
    license: 'U.S. public domain',
    summary:
      'Plain-language information on fluids, thirst and daily needs.',
    topic: 'Nutrition',
  },
  {
    id: 'learn-seasonal-eating',
    title: 'Eating with the seasons',
    source: 'Open-access public-health guidance',
    license: 'Open-access (summarised)',
    summary:
      'Seasonal, plant-forward eating tends to be fresher, lower-cost and lighter on the planet — a nature-connected way to nourish yourself.',
    topic: 'Nutrition',
  },
  {
    id: 'learn-nice-sleep',
    title: 'Better sleep — NICE guidance',
    source: 'NICE (UK)',
    url: 'https://www.nice.org.uk/guidance',
    license: 'Open access',
    summary:
      'Evidence-informed, non-pharmacological approaches to sleep hygiene and routine.',
    topic: 'Sleep',
  },
  {
    id: 'learn-cdc-sleep',
    title: 'How much sleep do I need?',
    source: 'U.S. CDC (public domain)',
    url: 'https://www.cdc.gov/sleep/index.html',
    license: 'U.S. public domain',
    summary:
      'Age-based sleep recommendations and why consistent rest matters.',
    topic: 'Sleep',
  },
  {
    id: 'learn-cochrane-mindful',
    title: 'Mindfulness for wellbeing (reviews)',
    source: 'Cochrane Library (open-access reviews)',
    url: 'https://www.cochranelibrary.com/',
    license: 'CC BY-NC-ND 4.0',
    summary:
      'Systematic reviews examining the effects of mindfulness-based interventions.',
    topic: 'Mind',
  },
  {
    id: 'learn-who-selfcare',
    title: 'WHO self-care interventions',
    source: 'World Health Organization (open-access)',
    url: 'https://www.who.int/publications/i/item/9789240094888',
    license: 'CC BY-NC-SA 3.0 IGO',
    summary:
      'Guidance on responsible self-care and knowing when to seek professional support.',
    topic: 'Mind',
  },
  {
    id: 'learn-nature-mental',
    title: 'Nature contact and mental health',
    source: 'University of Derby — Nature Connectedness (open-access)',
    url: 'https://www.derby.ac.uk/research/nature-connectedness/',
    license: 'Open-access research',
    summary:
      'How regular, meaningful contact with nature is associated with lower stress and better mood.',
    topic: 'Nature',
  },
  {
    id: 'learn-blue-space',
    title: 'Blue spaces and wellbeing',
    source: 'Open-access environmental-health research',
    license: 'Open-access research',
    summary:
      'Time near water (rivers, coasts, lakes) is consistently linked with calm and restored attention.',
    topic: 'Nature',
  },
  {
    id: 'learn-planetary-health',
    title: 'Planetary health & human health',
    source: 'The Lancet / Planetary Health (open-access)',
    url: 'https://www.thelancet.com/journals/lanplh/home',
    license: 'CC (open-access)',
    summary:
      'Human health and the health of the living world are intertwined — caring for nature cares for us.',
    topic: 'Connection',
  },
  {
    id: 'learn-green-exercise',
    title: 'Green exercise',
    source: 'Open-access behavioural-science research',
    license: 'Open-access research',
    summary:
      'Physical activity done in natural settings often feels easier and lifts mood more than the same activity indoors.',
    topic: 'Connection',
  },
  {
    id: 'learn-openmhealth',
    title: 'Open health-data standards',
    source: 'Open mHealth (Apache-2.0 / CC)',
    url: 'https://www.openmhealth.org/',
    license: 'Apache-2.0 / CC',
    summary:
      'Open standards that let wellness data be portable and interoperable — the kind of foundation a transparent app should stand on.',
    topic: 'Connection',
  },
];

export interface Principle {
  id: string;
  title: string;
  body: string;
  topic: Topic;
}

// The nature-based holistic framing that runs through the whole app.
export const PRINCIPLES: Principle[] = [
  {
    id: 'p1',
    title: 'You are nature',
    body: 'Wellbeing isn’t separate from the living world — it’s part of it. Small, regular contact with nature is foundational, not optional.',
    topic: 'Nature',
  },
  {
    id: 'p2',
    title: 'Gentle, not perfect',
    body: 'Tiny, sustainable habits beat dramatic overhauls. A five-minute walk counts. Progress over perfection.',
    topic: 'Movement',
  },
  {
    id: 'p3',
    title: 'Eat with the seasons',
    body: 'Favour whole, plant-forward, locally-in-season foods. Nourishment is connection to the land.',
    topic: 'Nutrition',
  },
  {
    id: 'p4',
    title: 'Rest is repair',
    body: 'Sleep and stillness are active forms of care. Protect a calm wind-down and morning light.',
    topic: 'Sleep',
  },
  {
    id: 'p5',
    title: 'Feel, then tend',
    body: 'Name your mood without judgement, then choose one small kind action — often outdoors.',
    topic: 'Mind',
  },
  {
    id: 'p6',
    title: 'Data stays yours',
    body: 'Everything is stored locally on your device. You can export, import or delete it at any time.',
    topic: 'Connection',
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

// Programmes re-cast as nature-based, holistic plans.
export const PROGRAMMES: Programme[] = [
  {
    id: 'prog-30-wild',
    title: '30 days, a little wild',
    description:
      'Rebuild a daily thread of nature connection, one small moment at a time.',
    modules: [
      { id: 'm1', title: 'Five minutes outside each morning' },
      { id: 'm2', title: 'Notice one living thing daily' },
      { id: 'm3', title: 'A green walk this week' },
      { id: 'm4', title: 'Eat one seasonal plant food' },
      { id: 'm5', title: 'A blue-space moment' },
      { id: 'm6', title: 'Night-sky wonder' },
      { id: 'm7', title: 'Reflect & plan next month' },
    ],
  },
  {
    id: 'prog-ground-move',
    title: 'Ground & move',
    description: 'Pair gentle movement with the natural world for steadier energy.',
    modules: [
      { id: 'm1', title: 'Pick a daily movement window' },
      { id: 'm2', title: 'Move outdoors where you can' },
      { id: 'm3', title: 'Start with 10 minutes' },
      { id: 'm4', title: 'Add a breathing pause outside' },
      { id: 'm5', title: 'Track without obsession' },
      { id: 'm6', title: 'Celebrate small wins' },
    ],
  },
  {
    id: 'prog-seasonal-table',
    title: 'Eat with the seasons',
    description: 'A nature-connected approach to everyday nourishment.',
    modules: [
      { id: 'm1', title: 'Find what’s in season near you' },
      { id: 'm2', title: 'Add one plant at each meal' },
      { id: 'm3', title: 'Drink water through the day' },
      { id: 'm4', title: 'Cook one seasonal recipe' },
      { id: 'm5', title: 'Reflect on how it felt' },
    ],
  },
  {
    id: 'prog-rest-sky',
    title: 'Rest under the sky',
    description: 'Build a calmer, nature-paced wind-down and wake routine.',
    modules: [
      { id: 'm1', title: 'Consistent wake time' },
      { id: 'm2', title: 'Morning sunlight' },
      { id: 'm3', title: 'Screen-free wind-down' },
      { id: 'm4', title: 'Caffeine cut-off' },
      { id: 'm5', title: 'Bedroom reset' },
      { id: 'm6', title: 'Breathing before bed' },
    ],
  },
];

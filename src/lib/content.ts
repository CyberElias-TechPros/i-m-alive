// Curated, locally-bundled wellness content for I'm Alive.
//
// I'm Alive frames wellbeing holistically and through a *connection-with-nature*
// lens. This file is the "curated local content" layer from the blueprint:
// no external API, no network dependency, no API keys or quotas — fully offline.
// Every learning item is original plain-language summarisation + a link to an
// open-access, nature-based source, with its licence noted (see ATTRIBUTIONS.md).
// We never reproduce third-party text, and we explicitly avoid pharmaceutical or
// clinical-treatment sources (see CONTENT_POLICY.md).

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

// Curated, nature-based learning library.
//
// Sourcing policy (see CONTENT_POLICY.md and GOVERNANCE.md): I'm Alive is a
// NATURE-based wellness commons. Content is drawn from nature-connected research,
// open-access environmental & planetary-health science, and open nature-technology
// projects — NOT pharmaceutical or clinical-treatment sources. A general health
// authority is cited only where it directly supports a nature-based point (e.g.
// physical activity in nature, planetary health). We never reproduce third-party
// text; every item is an original plain-language summary with a source link.

export const LEARNING_ITEMS: LearningItem[] = [
  {
    id: 'learn-nature-connectedness',
    title: 'Nature connectedness',
    source: 'University of Derby — Nature Connectedness (open-access)',
    url: 'https://www.derby.ac.uk/research/nature-connectedness/',
    license: 'Open-access research',
    summary:
      'Regular, meaningful contact with nature is associated with lower stress, better mood and a stronger sense of belonging to the living world.',
    topic: 'Nature',
  },
  {
    id: 'learn-green-exercise',
    title: 'Green exercise',
    source: 'Open-access behavioural-science research',
    license: 'Open-access research',
    summary:
      'Physical activity done in natural settings often feels easier and lifts mood more than the same activity indoors. Move outside where you can.',
    topic: 'Movement',
  },
  {
    id: 'learn-blue-space',
    title: 'Blue spaces and wellbeing',
    source: 'Open-access environmental-health research',
    license: 'Open-access research',
    summary:
      'Time near water — rivers, coasts, lakes, even rain — is consistently linked with calm and restored attention.',
    topic: 'Nature',
  },
  {
    id: 'learn-forest-bathing',
    title: 'Forest bathing (shinrin-yoku)',
    source: 'Open-access environmental-psychology research',
    license: 'Open-access research',
    summary:
      'Slow, sensory time among trees is studied for its calming effects on the nervous system. No equipment, just attention.',
    topic: 'Nature',
  },
  {
    id: 'learn-biodiversity-wellbeing',
    title: 'Biodiversity & human wellbeing',
    source: 'IPBES (open-access assessment)',
    url: 'https://ipbes.net/',
    license: 'Open-access',
    summary:
      'The variety of life around us underpins the conditions we depend on — and living among richer nature supports our own wellbeing.',
    topic: 'Connection',
  },
  {
    id: 'learn-planetary-health',
    title: 'Planetary health & human health',
    source: 'The Lancet / Planetary Health (open-access)',
    url: 'https://www.thelancet.com/journals/lanplh/home',
    license: 'CC (open-access)',
    summary:
      'Human health and the health of the living world are intertwined: caring for nature is, in a real sense, caring for ourselves.',
    topic: 'Connection',
  },
  {
    id: 'learn-seasonal-eating',
    title: 'Eating with the seasons',
    source: 'Open-access public-health & FAO guidance',
    url: 'https://www.fao.org/',
    license: 'Open-access (summarised)',
    summary:
      'Seasonal, plant-forward eating tends to be fresher, lower-cost and lighter on the planet — a nature-connected way to nourish yourself.',
    topic: 'Nutrition',
  },
  {
    id: 'learn-outdoor-light',
    title: 'Daylight, movement & mood',
    source: 'Open-access circadian & behavioural research',
    license: 'Open-access research',
    summary:
      'Daylight and outdoor movement help set a healthy body clock and steady mood. A short walk outside beats the same minutes indoors.',
    topic: 'Movement',
  },
  {
    id: 'learn-sleep-light',
    title: 'Sleep & natural light',
    source: 'Open-access sleep & circadian research',
    license: 'Open-access research',
    summary:
      'Morning light and a calm, screen-light wind-down support the natural sleep–wake rhythm. Nature sets the pace.',
    topic: 'Sleep',
  },
  {
    id: 'learn-gardening',
    title: 'Gardening & growing for wellbeing',
    source: 'Open gardening & horticultural guidance (e.g. RHS, extension services)',
    url: 'https://www.rhs.org.uk/',
    license: 'Open-access (summarised)',
    summary:
      'Tending plants — even a windowsill herb — builds nurture, routine and a direct bond with the living world.',
    topic: 'Nature',
  },
  {
    id: 'learn-citizen-science',
    title: 'Citizen science & nature',
    source: 'GBIF & iNaturalist (open biodiversity platforms)',
    url: 'https://www.gbif.org/',
    license: 'Open data / open-access',
    summary:
      'Observing and recording local nature (birds, plants, insects) turns a walk into participation in global knowledge — no special tools required.',
    topic: 'Nature',
  },
  {
    id: 'learn-open-nature-tech',
    title: 'Open nature-technology tools',
    source: 'GBIF, iNaturalist, Pl@ntNet, Plants of the World Online, OpenStreetMap, wger, Open mHealth, OpenVitals',
    url: 'https://www.openmhealth.org/',
    license: 'See each project (CC / open-source)',
    summary:
      'A growing ecosystem of open, nature-centred projects lets us learn about and care for the living world transparently — the kind of foundation a free commons should build on.',
    topic: 'Connection',
  },
  {
    id: 'learn-traditional-knowledge',
    title: 'Traditional & indigenous ecological knowledge',
    source: 'Attributed cultural & community knowledge',
    license: 'Attributed / cultural',
    summary:
      'Many communities hold deep, place-based knowledge of plants, seasons and stewardship. We credit it as cultural knowledge, not as medical advice.',
    topic: 'Connection',
  },
  {
    id: 'learn-health-literacy',
    title: 'Reading health information critically',
    source: 'Open health-literacy guidance',
    license: 'Open-access (summarised)',
    summary:
      'Learn to spot trustworthy sources, avoid overstated claims, and know when to consult a qualified professional. Nature-based living complements, never replaces, care.',
    topic: 'Mind',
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

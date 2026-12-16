// Curated, OFFLINE exercise library for I'm Alive.
//
// Bodyweight / natural-movement exercises modelled on the spirit of the MoveKit
// dataset (https://github.com/mshrisr/MoveKit), which is shared under CC BY 4.0.
// These descriptions are original, plain-language summaries — not a verbatim
// reproduction — and are for general fitness education only, not instruction
// from a healthcare professional. Start gently and stop if anything hurts.
//
// Licence: inspired by MoveKit (CC BY 4.0). This file is part of I'm Alive
// (AGPL-3.0-or-later). See ATTRIBUTIONS.md and DATA_SOURCES.md.

export type ExerciseCategory = 'mobility' | 'strength' | 'balance' | 'cardio';
export type Difficulty = 'beginner' | 'intermediate';

export interface ExerciseRecord {
  id: string;
  name: string;
  category: ExerciseCategory;
  difficulty: Difficulty;
  muscleGroups: string[];
  equipment: 'bodyweight';
  durationMin: number;
  instructions: string[];
}

export const EXERCISES: ExerciseRecord[] = [
  {
    id: 'ex-squat',
    name: 'Squat',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Legs', 'Glutes', 'Core'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'Stand with feet about hip-width apart, toes slightly out.',
      'Send hips back and bend knees as if sitting down, chest upright.',
      'Lower to a comfortable depth, then press through the feet to stand.',
    ],
  },
  {
    id: 'ex-lunge',
    name: 'Reverse lunge',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Legs', 'Glutes'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'From standing, step one foot back and lower until both knees are bent ~90°.',
      'Keep the front knee over the ankle and torso tall.',
      'Push back to standing and repeat on the other side.',
    ],
  },
  {
    id: 'ex-glute-bridge',
    name: 'Glute bridge',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Glutes', 'Core', 'Hamstrings'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'Lie on your back, knees bent, feet flat, arms by your sides.',
      'Squeeze the glutes and lift the hips until shoulders–hips–knees form a line.',
      'Lower slowly and repeat.',
    ],
  },
  {
    id: 'ex-pushup',
    name: 'Push-up (or wall push-up)',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Chest', 'Arms', 'Shoulders', 'Core'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'Hands under shoulders, body in a straight line (or incline from a wall/bench).',
      'Bend the elbows to lower the chest, keeping the body rigid.',
      'Press back up without shrugging the shoulders.',
    ],
  },
  {
    id: 'ex-plank',
    name: 'Forearm plank',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Core', 'Shoulders'],
    equipment: 'bodyweight',
    durationMin: 2,
    instructions: [
      'Forearms on the floor, elbows under shoulders, body in a straight line.',
      'Brace the belly and breathe steadily.',
      'Hold for a comfortable time; rest and repeat.',
    ],
  },
  {
    id: 'ex-birddog',
    name: 'Bird-dog',
    category: 'mobility',
    difficulty: 'beginner',
    muscleGroups: ['Core', 'Back', 'Glutes'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'On hands and knees, spine neutral.',
      'Reach one arm forward and the opposite leg back, keeping hips level.',
      'Return and switch sides slowly.',
    ],
  },
  {
    id: 'ex-catcow',
    name: 'Cat–cow',
    category: 'mobility',
    difficulty: 'beginner',
    muscleGroups: ['Spine', 'Core'],
    equipment: 'bodyweight',
    durationMin: 2,
    instructions: [
      'On hands and knees, inhale and arch the back, lifting the chest (cow).',
      'Exhale and round the spine, tucking the chin (cat).',
      'Flow slowly with the breath.',
    ],
  },
  {
    id: 'ex-hiphinge',
    name: 'Hip hinge (good morning)',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Hamstrings', 'Glutes', 'Back'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'Stand tall, soft knees, hands behind the head or on the hips.',
      'Hinge at the hips to tip the torso forward, keeping the back flat.',
      'Return to standing by squeezing the glutes.',
    ],
  },
  {
    id: 'ex-calf',
    name: 'Calf raise',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Calves'],
    equipment: 'bodyweight',
    durationMin: 2,
    instructions: [
      'Stand tall, feet hip-width apart.',
      'Rise onto the balls of the feet, then lower with control.',
      'Hold a support if needed for balance.',
    ],
  },
  {
    id: 'ex-stepup',
    name: 'Step-up',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Legs', 'Glutes'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'Use a sturdy step or low bench.',
      'Step one foot up, press to stand, then step back down with control.',
      'Alternate the leading foot.',
    ],
  },
  {
    id: 'ex-wallsit',
    name: 'Wall sit',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Legs', 'Glutes'],
    equipment: 'bodyweight',
    durationMin: 2,
    instructions: [
      'Slide down a wall until knees are bent about 90°.',
      'Keep the back flat and weight through the heels.',
      'Hold for a comfortable time.',
    ],
  },
  {
    id: 'ex-sidelying',
    name: 'Side-lying leg lift',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['Hips', 'Glutes'],
    equipment: 'bodyweight',
    durationMin: 2,
    instructions: [
      'Lie on one side, legs straight, head supported.',
      'Lift the top leg a little, keeping it straight, then lower.',
      'Repeat, then switch sides.',
    ],
  },
  {
    id: 'ex-march',
    name: 'Marching in place',
    category: 'cardio',
    difficulty: 'beginner',
    muscleGroups: ['Legs', 'Core'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'Stand tall and lift the knees alternately in a marching rhythm.',
      'Swing the arms naturally.',
      'Keep it light and breathe evenly.',
    ],
  },
  {
    id: 'ex-bearcrawl',
    name: 'Bear crawl',
    category: 'cardio',
    difficulty: 'intermediate',
    muscleGroups: ['Full body', 'Core', 'Shoulders'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'On hands and feet, hips high, knees soft.',
      'Step one hand and the opposite foot forward, then the other side.',
      'Move slowly, keeping the core braced.',
    ],
  },
  {
    id: 'ex-mountain',
    name: 'Mountain climber',
    category: 'cardio',
    difficulty: 'intermediate',
    muscleGroups: ['Core', 'Legs', 'Shoulders'],
    equipment: 'bodyweight',
    durationMin: 3,
    instructions: [
      'From a plank, bring one knee toward the chest.',
      'Switch legs quickly in a running motion.',
      'Keep the hips level and the breath steady.',
    ],
  },
  {
    id: 'ex-balance',
    name: 'Single-leg balance',
    category: 'balance',
    difficulty: 'beginner',
    muscleGroups: ['Ankles', 'Legs', 'Core'],
    equipment: 'bodyweight',
    durationMin: 2,
    instructions: [
      'Stand on one foot near a support.',
      'Find a still point to look at and soften the knee.',
      'Hold, then switch sides.',
    ],
  },
  {
    id: 'ex-ankle',
    name: 'Ankle mobility circles',
    category: 'mobility',
    difficulty: 'beginner',
    muscleGroups: ['Ankles'],
    equipment: 'bodyweight',
    durationMin: 2,
    instructions: [
      'Seated or standing, lift one foot slightly.',
      'Draw slow circles with the toes, both directions.',
      'Switch feet.',
    ],
  },
];

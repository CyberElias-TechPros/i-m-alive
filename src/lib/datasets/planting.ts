// Curated, OFFLINE seasonal planting calendar for I'm Alive — Grow & Garden.
//
// A generalised calendar oriented to a warm / tropical year (e.g. Lagos, Nigeria
// and much of West Africa), where there are typically two main growing seasons
// (early & late rains). Planting windows vary widely by microclimate, altitude,
// soil and local practice — this is educational guidance, not a prescription.
// Sources: open-access agricultural extension and gardening guidance (e.g. FAO,
// national agricultural extension services). See ATTRIBUTIONS.md.

export interface MonthPlan {
  month: number; // 0 = January
  name: string;
  /** Sow seeds / start indoors this month. */
  sow: string[];
  /** Transplant seedlings / plant out this month. */
  plant: string[];
  /** Typically ready to harvest this month. */
  harvest: string[];
  note?: string;
}

export const PLANTING_CALENDAR: MonthPlan[] = [
  {
    month: 0,
    name: 'January',
    sow: ['Tomato', 'Pepper (chilli)', 'Okra', 'Cowpea', 'Amaranth (greens)'],
    plant: ['Early maize', 'Garden egg'],
    harvest: ['Dry-season greens', 'Late cassava'],
    note: 'Dry season: rely on irrigation or early-morning watering.',
  },
  {
    month: 1,
    name: 'February',
    sow: ['Maize (early)', 'Cowpea', 'Groundnut', 'Ugu (fluted pumpkin)'],
    plant: ['Tomato', 'Pepper', 'Okra seedlings'],
    harvest: ['Early maize starts', 'Amaranth'],
  },
  {
    month: 2,
    name: 'March',
    sow: ['Maize', 'Yam (sets)', 'Cassava (cuttings)', 'Plantain suckers'],
    plant: ['Okra', 'Cowpea', 'Groundnut'],
    harvest: ['Tomato', 'Pepper', 'Garden egg'],
    note: 'First rains arrive — a peak planting window.',
  },
  {
    month: 3,
    name: 'April',
    sow: ['Cassava', 'Yam', 'Maize (second)', 'Soybean'],
    plant: ['Plantain', 'Sweet potato vines', 'Ugu'],
    harvest: ['Early maize', 'Okra', 'Amaranth'],
  },
  {
    month: 4,
    name: 'May',
    sow: ['Okra', 'Cowpea', 'Groundnut', 'Bitterleaf'],
    plant: ['Cassava', 'Yam', 'Maize'],
    harvest: ['Maize', 'Tomato', 'Pepper'],
  },
  {
    month: 5,
    name: 'June',
    sow: ['Cassava', 'Sweet potato', 'Ugu', 'Amaranth'],
    plant: ['Plantain', 'Bitterleaf', 'Garden egg'],
    harvest: ['Early cassava', 'Okra', 'Cowpea'],
    note: 'Peak rainy season — watch drainage and pests.',
  },
  {
    month: 6,
    name: 'July',
    sow: ['Maize (late)', 'Cowpea', 'Groundnut', 'Soybean'],
    plant: ['Cassava', 'Yam', 'Sweet potato'],
    harvest: ['Maize', 'Plantain', 'Pepper'],
  },
  {
    month: 7,
    name: 'August',
    sow: ['Cassava', 'Ugu', 'Bitterleaf', 'Amaranth'],
    plant: ['Plantain suckers', 'Sweet potato'],
    harvest: ['Maize', 'Okra', 'Groundnut'],
  },
  {
    month: 8,
    name: 'September',
    sow: ['Maize (late)', 'Cowpea', 'Soybean'],
    plant: ['Cassava', 'Yam (late)', 'Ugu'],
    harvest: ['Cassava', 'Plantain', 'Tomato'],
    note: 'Second growing season — good time for root crops.',
  },
  {
    month: 9,
    name: 'October',
    sow: ['Cowpea', 'Groundnut', 'Ugu', 'Amaranth'],
    plant: ['Cassava', 'Sweet potato', 'Bitterleaf'],
    harvest: ['Yam', 'Maize', 'Pepper'],
  },
  {
    month: 10,
    name: 'November',
    sow: ['Cowpea (dry-season)', 'Ugu', 'Amaranth'],
    plant: ['Cassava', 'Plantain'],
    harvest: ['Yam (main)', 'Cassava', 'Groundnut'],
    note: 'Dry season begins — reduce watering as rains end.',
  },
  {
    month: 11,
    name: 'December',
    sow: ['Tomato (dry-season)', 'Pepper', 'Amaranth'],
    plant: ['Garden egg', 'Ugu'],
    harvest: ['Cassava', 'Plantain', 'Dry-season greens'],
  },
];

export function monthPlan(monthIndex: number): MonthPlan {
  const idx = ((monthIndex % 12) + 12) % 12;
  return PLANTING_CALENDAR[idx];
}

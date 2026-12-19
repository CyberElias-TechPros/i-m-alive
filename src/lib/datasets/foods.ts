// Curated, OFFLINE food reference for I'm Alive.
//
// Values are per 100 g of edible portion and are approximate reference figures
// modelled on the structure of the U.S. Department of Agriculture FoodData
// Central (USDA FDC) public dataset. USDA FDC data is released under CC0 (public
// domain). This is a deliberately small, curated sample — it is NOT a substitute
// for the full USDA FDC database, which can be imported for richer coverage.
//
// Licence: data sourced from USDA FoodData Central (CC0). This file is part of
// I'm Alive (AGPL-3.0-or-later). See ATTRIBUTIONS.md and DATA_SOURCES.md.

export type FoodCategory =
  | 'Vegetables'
  | 'Fruits'
  | 'Tubers & Grains'
  | 'Legumes'
  | 'Protein'
  | 'Nuts & Seeds'
  | 'Dairy & Alternatives'
  | 'Fats & Oils';

export interface FoodRecord {
  id: string;
  name: string;
  category: FoodCategory;
  /** A typical portion and its approximate weight, for context only. */
  portion: string;
  energyKcal: number;
  proteinG: number;
  fatG: number;
  carbG: number;
  fiberG: number;
  source: string;
  license: string;
}

export const FOODS: FoodRecord[] = [
  // Vegetables
  { id: 'food-spinach', name: 'Spinach (cooked)', category: 'Vegetables', portion: '1 cup (≈180 g)', energyKcal: 23, proteinG: 2.9, fatG: 0.4, carbG: 3.6, fiberG: 2.2, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-okra', name: 'Okra (cooked)', category: 'Vegetables', portion: '1 cup (≈100 g)', energyKcal: 33, proteinG: 1.9, fatG: 0.2, carbG: 7.5, fiberG: 3.2, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-tomato', name: 'Tomato (raw)', category: 'Vegetables', portion: '1 medium (≈123 g)', energyKcal: 18, proteinG: 0.9, fatG: 0.2, carbG: 3.9, fiberG: 1.2, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-onion', name: 'Onion (raw)', category: 'Vegetables', portion: '1 medium (≈110 g)', energyKcal: 40, proteinG: 1.1, fatG: 0.1, carbG: 9.3, fiberG: 1.7, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-carrot', name: 'Carrot (raw)', category: 'Vegetables', portion: '1 medium (≈61 g)', energyKcal: 41, proteinG: 0.9, fatG: 0.2, carbG: 9.6, fiberG: 2.8, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-pepper', name: 'Bell pepper (raw)', category: 'Vegetables', portion: '1 medium (≈119 g)', energyKcal: 31, proteinG: 1.0, fatG: 0.3, carbG: 6.0, fiberG: 2.1, source: 'USDA FoodData Central (CC0)', license: 'CC0' },

  // Fruits
  { id: 'food-banana', name: 'Banana (raw)', category: 'Fruits', portion: '1 medium (≈118 g)', energyKcal: 89, proteinG: 1.1, fatG: 0.3, carbG: 22.8, fiberG: 2.6, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-orange', name: 'Orange (raw)', category: 'Fruits', portion: '1 medium (≈131 g)', energyKcal: 47, proteinG: 0.9, fatG: 0.1, carbG: 11.8, fiberG: 2.4, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-mango', name: 'Mango (raw)', category: 'Fruits', portion: '1 cup slices (≈165 g)', energyKcal: 60, proteinG: 0.8, fatG: 0.4, carbG: 15.0, fiberG: 1.6, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-pineapple', name: 'Pineapple (raw)', category: 'Fruits', portion: '1 cup (≈165 g)', energyKcal: 50, proteinG: 0.5, fatG: 0.1, carbG: 13.1, fiberG: 1.4, source: 'USDA FoodData Central (CC0)', license: 'CC0' },

  // Tubers & Grains (West-African staples emphasised)
  { id: 'food-cassava', name: 'Cassava (boiled)', category: 'Tubers & Grains', portion: '1 cup (≈150 g)', energyKcal: 112, proteinG: 0.4, fatG: 0.1, carbG: 27.0, fiberG: 1.8, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-yam', name: 'Yam (boiled)', category: 'Tubers & Grains', portion: '1 cup (≈150 g)', energyKcal: 118, proteinG: 1.5, fatG: 0.1, carbG: 28.0, fiberG: 4.1, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-plantain', name: 'Plantain (boiled)', category: 'Tubers & Grains', portion: '1 cup (≈150 g)', energyKcal: 122, proteinG: 1.3, fatG: 0.4, carbG: 31.0, fiberG: 2.3, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-rice', name: 'Rice (white, cooked)', category: 'Tubers & Grains', portion: '1 cup (≈158 g)', energyKcal: 130, proteinG: 2.4, fatG: 0.3, carbG: 28.6, fiberG: 0.4, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-fonio', name: 'Fonio (cooked)', category: 'Tubers & Grains', portion: '1 cup (≈150 g)', energyKcal: 120, proteinG: 1.5, fatG: 0.5, carbG: 25.0, fiberG: 1.0, source: 'USDA FoodData Central (CC0) — modelled', license: 'CC0' },
  { id: 'food-millet', name: 'Millet (cooked)', category: 'Tubers & Grains', portion: '1 cup (≈175 g)', energyKcal: 119, proteinG: 3.5, fatG: 1.0, carbG: 23.7, fiberG: 1.3, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-sorghum', name: 'Sorghum (cooked)', category: 'Tubers & Grains', portion: '1 cup (≈160 g)', energyKcal: 121, proteinG: 4.4, fatG: 1.5, carbG: 24.0, fiberG: 2.0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-corn', name: 'Maize / corn (boiled)', category: 'Tubers & Grains', portion: '1 ear (≈90 g)', energyKcal: 112, proteinG: 4.0, fatG: 1.5, carbG: 23.0, fiberG: 2.7, source: 'USDA FoodData Central (CC0)', license: 'CC0' },

  // Legumes
  { id: 'food-cowpeas', name: 'Cowpeas / black-eyed beans (cooked)', category: 'Legumes', portion: '1 cup (≈165 g)', energyKcal: 121, proteinG: 7.7, fatG: 0.6, carbG: 22.4, fiberG: 6.0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-peanut', name: 'Groundnut / peanut (raw)', category: 'Legumes', portion: '1 handful (≈28 g)', energyKcal: 567, proteinG: 25.8, fatG: 49.2, carbG: 16.1, fiberG: 8.5, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-soybean', name: 'Soybean (cooked)', category: 'Legumes', portion: '1 cup (≈172 g)', energyKcal: 173, proteinG: 16.6, fatG: 9.0, carbG: 9.9, fiberG: 6.0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },

  // Protein
  { id: 'food-egg', name: 'Egg (boiled)', category: 'Protein', portion: '1 large (≈50 g)', energyKcal: 155, proteinG: 12.6, fatG: 10.6, carbG: 1.1, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-chicken', name: 'Chicken (roasted)', category: 'Protein', portion: '1 breast (≈140 g)', energyKcal: 165, proteinG: 31.0, fatG: 3.6, carbG: 0, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-tilapia', name: 'Tilapia (cooked)', category: 'Protein', portion: '1 fillet (≈100 g)', energyKcal: 129, proteinG: 26.0, fatG: 2.7, carbG: 0, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-beef', name: 'Beef, lean (cooked)', category: 'Protein', portion: '1 portion (≈100 g)', energyKcal: 201, proteinG: 30.0, fatG: 8.7, carbG: 0, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },

  // Nuts & Seeds
  { id: 'food-sesame', name: 'Sesame seeds', category: 'Nuts & Seeds', portion: '1 tbsp (≈9 g)', energyKcal: 573, proteinG: 17.7, fatG: 49.7, carbG: 23.4, fiberG: 11.8, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-pumpkin', name: 'Pumpkin seeds', category: 'Nuts & Seeds', portion: '1 handful (≈28 g)', energyKcal: 559, proteinG: 30.0, fatG: 49.0, carbG: 10.7, fiberG: 6.0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },

  // Dairy & Alternatives
  { id: 'food-milk', name: 'Cow milk (whole)', category: 'Dairy & Alternatives', portion: '1 cup (≈244 g)', energyKcal: 61, proteinG: 3.2, fatG: 3.3, carbG: 4.8, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-yogurt', name: 'Yogurt (plain)', category: 'Dairy & Alternatives', portion: '1 cup (≈245 g)', energyKcal: 61, proteinG: 3.5, fatG: 3.3, carbG: 4.7, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-tofu', name: 'Tofu (firm)', category: 'Dairy & Alternatives', portion: '1/2 cup (≈126 g)', energyKcal: 144, proteinG: 15.8, fatG: 8.7, carbG: 2.8, fiberG: 2.3, source: 'USDA FoodData Central (CC0)', license: 'CC0' },

  // Fats & Oils
  { id: 'food-palm', name: 'Palm oil', category: 'Fats & Oils', portion: '1 tbsp (≈14 g)', energyKcal: 884, proteinG: 0, fatG: 100.0, carbG: 0, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
  { id: 'food-groundnut-oil', name: 'Groundnut oil', category: 'Fats & Oils', portion: '1 tbsp (≈14 g)', energyKcal: 884, proteinG: 0, fatG: 100.0, carbG: 0, fiberG: 0, source: 'USDA FoodData Central (CC0)', license: 'CC0' },
];

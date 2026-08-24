import type { SubstituteResult } from '../types';

export const SUBSTITUTE_MAP: Record<string, { alternatives: { name: string; reason: string; category?: string; priceEstimate?: number }[] }> = {
  milk: {
    alternatives: [
      { name: 'Almond Milk', reason: 'Plant-based, lactose-free with a light nutty flavor.', category: 'Dairy Alternatives', priceEstimate: 240 },
      { name: 'Soy Milk', reason: 'High protein dairy-free alternative, great for cooking and coffee.', category: 'Dairy Alternatives', priceEstimate: 135 },
      { name: 'Organic Milk', reason: 'Pure dairy alternative produced without synthetic pesticides.', category: 'Dairy', priceEstimate: 95 }
    ]
  },
  butter: {
    alternatives: [
      { name: 'Vegan Butter', reason: '100% plant-based and dairy-free replacement with rich spreadable texture.', category: 'Dairy Alternatives', priceEstimate: 180 },
      { name: 'Organic Olive Oil (500ml)', reason: 'Heart-healthy fat alternative for sauteing and cooking.', category: 'Pantry', priceEstimate: 480 },
      { name: 'Organic Butter', reason: 'Grass-fed organic dairy option.', category: 'Dairy', priceEstimate: 120 }
    ]
  },
  bread: {
    alternatives: [
      { name: 'Whole Wheat Bread', reason: 'Higher fiber, unrefined flour alternative to white bread.', category: 'Bakery', priceEstimate: 55 },
      { name: 'Organic Multigrain Bread', reason: 'Dense, nutrient-dense loaf with flax, oats, and sunflower seeds.', category: 'Bakery', priceEstimate: 85 }
    ]
  },
  sugar: {
    alternatives: [
      { name: 'Pure Honey', reason: 'Natural unrefined sweetener with antioxidants.', category: 'Pantry', priceEstimate: 190 },
      { name: 'Organic Jaggery Powder', reason: 'Mineral-rich unrefined cane sugar substitute.', category: 'Pantry', priceEstimate: 80 }
    ]
  },
  coffee: {
    alternatives: [
      { name: 'Green Tea (25 Bags)', reason: 'Gentle caffeine boost with soothing L-theanine and antioxidants.', category: 'Beverages', priceEstimate: 180 },
      { name: 'Matcha Green Tea', reason: 'Sustained calm focus without the coffee crash.', category: 'Beverages', priceEstimate: 350 }
    ]
  },
  toothpaste: {
    alternatives: [
      { name: 'Sensodyne Rapid Relief', reason: 'Formulated specifically for sensitive gums and teeth.', category: 'Personal Care', priceEstimate: 290 },
      { name: 'Ayurvedic Toothpaste', reason: 'Natural herbal formula with clove and mint extracts.', category: 'Personal Care', priceEstimate: 110 }
    ]
  },
  oil: {
    alternatives: [
      { name: 'Organic Olive Oil (500ml)', reason: 'Cold-pressed healthy unsaturated fat suitable for dressings and light cooking.', category: 'Pantry', priceEstimate: 480 },
      { name: 'Sunflower Cooking Oil (1L)', reason: 'Neutral high smoke point everyday cooking oil.', category: 'Pantry', priceEstimate: 165 }
    ]
  },
  eggs: {
    alternatives: [
      { name: 'Organic Eggs (Pack of 6)', reason: 'Free-range, antibiotic-free nutritious alternative.', category: 'Poultry', priceEstimate: 130 },
      { name: 'Greek Yogurt', reason: 'High-protein baking binder and breakfast substitute.', category: 'Dairy', priceEstimate: 60 }
    ]
  },
  chips: {
    alternatives: [
      { name: 'Trail Mix (200g)', reason: 'Crunchy, nutrient-rich baked nuts and dried fruits.', category: 'Snacks', priceEstimate: 250 },
      { name: 'Energy Bars (Pack of 4)', reason: 'Healthy whole grain snack on the go.', category: 'Snacks', priceEstimate: 199 }
    ]
  }
};

export function getProductSubstitutes(rawItemName: string): SubstituteResult | null {
  const normalized = rawItemName.toLowerCase().trim();
  
  // Direct match or partial match in key
  for (const [key, val] of Object.entries(SUBSTITUTE_MAP)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return {
        originalItem: rawItemName,
        alternatives: val.alternatives,
        explanation: `Found ${val.alternatives.length} healthier or dietary alternatives for "${rawItemName}".`
      };
    }
  }
  
  // Default general fallback if unknown item
  return {
    originalItem: rawItemName,
    alternatives: [
      { name: `Organic ${rawItemName}`, reason: 'Standard organic equivalent.', category: 'General' },
      { name: `Fresh ${rawItemName}`, reason: 'Fresh local variety.', category: 'General' }
    ],
    explanation: `No direct mapped substitute for "${rawItemName}". Showing general quality alternatives.`
  };
}

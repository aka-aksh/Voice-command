export const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Produce: ['apple', 'apples', 'banana', 'bananas', 'tomato', 'tomatoes', 'spinach', 'watermelon', 'strawberry', 'strawberries', 'orange', 'oranges', 'onion', 'onions', 'potato', 'potatoes', 'lemon', 'lemons', 'mango', 'mangoes', 'fruit', 'fruits', 'vegetable', 'vegetables', 'salad', 'greens'],
  Dairy: ['milk', 'butter', 'cheese', 'yogurt', 'curd', 'paneer', 'cream', 'ghee', 'dairy', 'doodh', 'makhan', 'leche', 'mantequilla', 'queso'],
  'Dairy Alternatives': ['almond milk', 'soy milk', 'oat milk', 'vegan butter', 'plant-based milk'],
  Bakery: ['bread', 'bun', 'buns', 'bagel', 'bagels', 'croissant', 'croissants', 'loaf', 'loaves', 'pav', 'roti', 'pan'],
  Breakfast: ['cereal', 'corn flakes', 'cornflakes', 'oats', 'muesli', 'granola', 'pancake'],
  Poultry: ['egg', 'eggs', 'anda', 'ande', 'huevo', 'huevos', 'chicken'],
  Beverages: ['coffee', 'tea', 'juice', 'coconut water', 'lemonade', 'soda', 'cold drink', 'water', 'chai', 'cafe', 'te', 'jugo'],
  Snacks: ['chips', 'chocolate', 'chocolates', 'biscuit', 'biscuits', 'cookie', 'cookies', 'crackers', 'nachos', 'trail mix', 'energy bar', 'marshmallows', 'namkeen'],
  'Personal Care': ['toothpaste', 'toothbrush', 'soap', 'shampoo', 'conditioner', 'cleanser', 'antiseptic', 'dettol', 'colgate', 'sensodyne', 'face wash', 'pasta de dientes'],
  Pantry: ['rice', 'flour', 'sugar', 'salt', 'oil', 'olive oil', 'cooking oil', 'spices', 'dal', 'pulses', 'pasta', 'sauce', 'chawal', 'cheeni', 'namak', 'tel', 'arroz', 'azucar', 'aceite'],
  Household: ['dishwash', 'detergent', 'cleaner', 'surface cleaner', 'sponge', 'tissue', 'napkin', 'trash bag', 'vim', 'lizol'],
  Frozen: ['ice cream', 'frozen peas', 'frozen', 'popsicle', 'helado']
};

export const DEFAULT_UNIT_MAP: Record<string, string> = {
  milk: 'liters',
  oil: 'liters',
  water: 'liters',
  juice: 'bottles',
  'coconut water': 'bottles',
  bread: 'loaves',
  apples: 'kg',
  apple: 'kg',
  bananas: 'dozen',
  banana: 'dozen',
  tomatoes: 'kg',
  tomato: 'kg',
  spinach: 'bunches',
  watermelon: 'pieces',
  strawberries: 'boxes',
  strawberry: 'boxes',
  butter: 'packs',
  cheese: 'packs',
  yogurt: 'cups',
  eggs: 'packs',
  egg: 'packs',
  chips: 'packs',
  chocolate: 'bars',
  coffee: 'jars',
  tea: 'boxes',
  toothpaste: 'tubes',
  rice: 'kg',
  sugar: 'kg',
  salt: 'kg',
  dishwash: 'bottles',
  cleaner: 'bottles',
  oats: 'packs',
  cereal: 'boxes',
  'energy bars': 'packs',
  'trail mix': 'packs',
  marshmallows: 'packs',
  'ice cream': 'tubs'
};

export function inferCategory(itemName: string): string {
  const lower = itemName.toLowerCase().trim();
  
  // 1. Exact full name match in keywords
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.includes(lower)) {
      return category;
    }
  }

  // 2. Word boundary or multi-word match (check longer keywords first)
  const allEntries: { category: string; kw: string }[] = [];
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const kw of keywords) {
      allEntries.push({ category, kw });
    }
  }
  // Sort descending by keyword length
  allEntries.sort((a, b) => b.kw.length - a.kw.length);

  for (const { category, kw } of allEntries) {
    const wordBoundaryRegex = new RegExp(`\\b${kw}\\b`, 'i');
    if (wordBoundaryRegex.test(lower)) {
      return category;
    }
  }

  return 'General';
}

export function inferDefaultUnit(itemName: string): string {
  const lower = itemName.toLowerCase().trim();
  for (const [key, unit] of Object.entries(DEFAULT_UNIT_MAP)) {
    if (lower.includes(key)) {
      return unit;
    }
  }
  return 'items';
}

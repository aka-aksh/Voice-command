export interface ContextBundle {
  keywords: string[];
  contextName: string;
  explanationTemplate: (context: string) => string;
  items: {
    name: string;
    category: string;
    quantity: number;
    unit: string;
    reason: string;
    priceEstimate: number;
  }[];
}

export const CONTEXT_BUNDLES: ContextBundle[] = [
  {
    keywords: ['guests', 'hosting', 'visitor', 'visitors', 'friends over', 'entertaining'],
    contextName: 'Hosting Guests',
    explanationTemplate: (ctx) => `Recommended hosting essentials because you mentioned "${ctx}".`,
    items: [
      { name: 'Classic Instant Coffee', category: 'Beverages', quantity: 1, unit: 'jars', reason: 'Fresh hot coffee for welcoming your guests.', priceEstimate: 320 },
      { name: 'Tortilla Chips', category: 'Snacks', quantity: 2, unit: 'packs', reason: 'Crowd-favorite crispy appetizer.', priceEstimate: 50 },
      { name: '100% Orange Juice', category: 'Beverages', quantity: 2, unit: 'bottles', reason: 'Refreshing welcome beverage for visitors.', priceEstimate: 140 },
      { name: 'Cheddar Cheese', category: 'Dairy', quantity: 1, unit: 'packs', reason: 'Great for snack platters and finger foods.', priceEstimate: 140 }
    ]
  },
  {
    keywords: ['party', 'party tonight', 'celebrate', 'celebration', 'gathering', 'get together'],
    contextName: 'Party Essentials',
    explanationTemplate: (ctx) => `Party snack bundle prepared for "${ctx}".`,
    items: [
      { name: 'Tortilla Chips', category: 'Snacks', quantity: 3, unit: 'packs', reason: 'Party bowl essential snack.', priceEstimate: 50 },
      { name: 'Potato Chips', category: 'Snacks', quantity: 3, unit: 'packs', reason: 'Quick crunchy party snack.', priceEstimate: 30 },
      { name: 'Classic Lemonade', category: 'Beverages', quantity: 4, unit: 'pouches', reason: 'Refreshing chilled drinks for partygoers.', priceEstimate: 35 },
      { name: 'Vanilla Ice Cream (700ml)', category: 'Frozen', quantity: 2, unit: 'tubs', reason: 'Easy party dessert for everyone.', priceEstimate: 190 }
    ]
  },
  {
    keywords: ['camping', 'camp', 'going camping', 'campsite', 'hiking', 'outdoors', 'trekking'],
    contextName: 'Camping Essentials',
    explanationTemplate: (ctx) => `Outdoor camping bundle recommended because you said "${ctx}".`,
    items: [
      { name: 'Trail Mix (200g)', category: 'Snacks', quantity: 2, unit: 'packs', reason: 'High-energy lightweight trail nutrition.', priceEstimate: 250 },
      { name: 'Roasting Marshmallows', category: 'Snacks', quantity: 2, unit: 'packs', reason: 'Classic campfire treat.', priceEstimate: 180 },
      { name: 'Energy Bars (Pack of 4)', category: 'Snacks', quantity: 2, unit: 'packs', reason: 'Quick sustained energy on the trails.', priceEstimate: 199 },
      { name: 'Tender Coconut Water', category: 'Beverages', quantity: 4, unit: 'bottles', reason: 'Portable electrolyte hydration for outdoor activities.', priceEstimate: 60 }
    ]
  },
  {
    keywords: ['breakfast', 'brunch', 'morning meal', 'morning'],
    contextName: 'Breakfast Essentials',
    explanationTemplate: (ctx) => `Healthy breakfast items suggested for "${ctx}".`,
    items: [
      { name: 'Whole Wheat Bread', category: 'Bakery', quantity: 1, unit: 'loaves', reason: 'Wholesome toast to start your day.', priceEstimate: 55 },
      { name: 'Eggs (Pack of 6)', category: 'Poultry', quantity: 2, unit: 'packs', reason: 'High protein breakfast staple.', priceEstimate: 75 },
      { name: 'Fresh Milk', category: 'Dairy', quantity: 1, unit: 'liters', reason: 'Morning tea, coffee, or cereal essential.', priceEstimate: 65 },
      { name: 'Bananas', category: 'Produce', quantity: 1, unit: 'dozen', reason: 'Quick potassium-packed energy fruit.', priceEstimate: 60 }
    ]
  },
  {
    keywords: ['movie night', 'movie', 'binge watch', 'netflix', 'film night'],
    contextName: 'Movie Night Treats',
    explanationTemplate: (ctx) => `Movie night snacks recommended for "${ctx}".`,
    items: [
      { name: 'Potato Chips', category: 'Snacks', quantity: 2, unit: 'packs', reason: 'Classic crunchy movie accompaniment.', priceEstimate: 30 },
      { name: 'Organic Dark Chocolate', category: 'Snacks', quantity: 2, unit: 'bars', reason: 'Gourmet sweet indulgence during films.', priceEstimate: 110 },
      { name: '100% Orange Juice', category: 'Beverages', quantity: 1, unit: 'bottles', reason: 'Chilled refreshing sip.', priceEstimate: 140 }
    ]
  },
  {
    keywords: ['travel', 'road trip', 'journey', 'flight', 'traveling', 'travelling'],
    contextName: 'Travel & Road Trip',
    explanationTemplate: (ctx) => `Portable travel snacks and hydration for "${ctx}".`,
    items: [
      { name: 'Energy Bars (Pack of 4)', category: 'Snacks', quantity: 2, unit: 'packs', reason: 'Compact, non-perishable snack for travel.', priceEstimate: 199 },
      { name: 'Trail Mix (200g)', category: 'Snacks', quantity: 1, unit: 'packs', reason: 'Mess-free energy boost on the go.', priceEstimate: 250 },
      { name: 'Tender Coconut Water', category: 'Beverages', quantity: 2, unit: 'bottles', reason: 'Clean hydration while on the road.', priceEstimate: 60 }
    ]
  },
  {
    keywords: ['workout', 'gym', 'fitness', 'exercise', 'training'],
    contextName: 'Fitness & Workout',
    explanationTemplate: (ctx) => `Nutritional fuel recommended for "${ctx}".`,
    items: [
      { name: 'Bananas', category: 'Produce', quantity: 1, unit: 'dozen', reason: 'Pre-workout fast-acting carb and potassium boost.', priceEstimate: 60 },
      { name: 'Greek Yogurt', category: 'Dairy', quantity: 2, unit: 'cups', reason: 'Post-workout protein muscle recovery.', priceEstimate: 60 },
      { name: 'Eggs (Pack of 6)', category: 'Poultry', quantity: 2, unit: 'packs', reason: 'Clean lean protein for strength building.', priceEstimate: 75 }
    ]
  }
];

export function findContextBundle(transcript: string): ContextBundle | null {
  const lower = transcript.toLowerCase();
  for (const bundle of CONTEXT_BUNDLES) {
    if (bundle.keywords.some((kw) => lower.includes(kw))) {
      return bundle;
    }
  }
  return null;
}

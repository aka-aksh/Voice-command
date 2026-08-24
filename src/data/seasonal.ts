export interface SeasonalRule {
  month: number; // 0 = Jan, 11 = Dec
  seasonName: string;
  items: {
    name: string;
    category: string;
    quantity: number;
    unit: string;
    reason: string;
    priceEstimate: number;
  }[];
}

export const SEASONAL_RULES: Record<number, { seasonName: string; items: { name: string; category: string; quantity: number; unit: string; reason: string; priceEstimate: number }[] }> = {
  // Spring (Feb - Apr)
  1: {
    seasonName: 'Spring Fresh',
    items: [
      { name: 'Fresh Strawberries', category: 'Produce', quantity: 1, unit: 'boxes', reason: 'Freshly harvested spring strawberries are at peak sweetness.', priceEstimate: 150 },
      { name: 'Organic Spinach', category: 'Produce', quantity: 2, unit: 'bunches', reason: 'Tender spring greens for refreshing salads.', priceEstimate: 50 },
      { name: 'Green Tea (25 Bags)', category: 'Beverages', quantity: 1, unit: 'boxes', reason: 'Antioxidant-rich spring detox brew.', priceEstimate: 180 }
    ]
  },
  2: {
    seasonName: 'Spring Fresh',
    items: [
      { name: 'Fresh Strawberries', category: 'Produce', quantity: 1, unit: 'boxes', reason: 'Peak spring harvest.', priceEstimate: 150 },
      { name: 'Tender Coconut Water', category: 'Beverages', quantity: 2, unit: 'bottles', reason: 'Natural hydration as temperatures start rising.', priceEstimate: 60 }
    ]
  },
  3: {
    seasonName: 'Early Summer',
    items: [
      { name: 'Sweet Watermelon', category: 'Produce', quantity: 1, unit: 'pieces', reason: 'Hydrating summer staple at peak season.', priceEstimate: 90 },
      { name: 'Classic Lemonade', category: 'Beverages', quantity: 2, unit: 'pouches', reason: 'Chilled citrus refreshment for warm afternoons.', priceEstimate: 35 },
      { name: 'Vanilla Ice Cream (700ml)', category: 'Frozen', quantity: 1, unit: 'tubs', reason: 'Classic cooling treat for sunny days.', priceEstimate: 190 }
    ]
  },
  // Summer (May - Jul)
  4: {
    seasonName: 'Peak Summer',
    items: [
      { name: 'Sweet Watermelon', category: 'Produce', quantity: 1, unit: 'pieces', reason: 'Crisp, refreshing hydration in peak summer.', priceEstimate: 90 },
      { name: 'Tender Coconut Water', category: 'Beverages', quantity: 3, unit: 'bottles', reason: 'Electrolyte replenishment for hot weather.', priceEstimate: 60 },
      { name: 'Classic Lemonade', category: 'Beverages', quantity: 3, unit: 'pouches', reason: 'Refreshing cold beverage during summer heat.', priceEstimate: 35 },
      { name: 'Vanilla Ice Cream (700ml)', category: 'Frozen', quantity: 1, unit: 'tubs', reason: 'Beat the heat with delicious frozen dessert.', priceEstimate: 190 }
    ]
  },
  5: {
    seasonName: 'Peak Summer',
    items: [
      { name: 'Sweet Watermelon', category: 'Produce', quantity: 1, unit: 'pieces', reason: 'Juicy summer melon in high demand.', priceEstimate: 90 },
      { name: 'Tender Coconut Water', category: 'Beverages', quantity: 2, unit: 'bottles', reason: 'Natural cooling drink.', priceEstimate: 60 },
      { name: 'Vanilla Ice Cream (700ml)', category: 'Frozen', quantity: 1, unit: 'tubs', reason: 'Cool down on warm evenings.', priceEstimate: 190 }
    ]
  },
  6: {
    seasonName: 'Monsoon / Mid-Year',
    items: [
      { name: 'Classic Instant Coffee', category: 'Beverages', quantity: 1, unit: 'jars', reason: 'Warm comforting hot coffee for rainy days.', priceEstimate: 320 },
      { name: 'Green Tea (25 Bags)', category: 'Beverages', quantity: 1, unit: 'boxes', reason: 'Herbal immunity booster during the monsoon.', priceEstimate: 180 },
      { name: 'Potato Chips', category: 'Snacks', quantity: 2, unit: 'packs', reason: 'Rainy day snack essential.', priceEstimate: 30 }
    ]
  },
  // Monsoon / Late Summer (Aug - Sep)
  7: {
    seasonName: 'Late Summer / Monsoon',
    items: [
      { name: 'Sweet Watermelon', category: 'Produce', quantity: 1, unit: 'pieces', reason: 'Summer seasonal fruit still at peak flavor.', priceEstimate: 90 },
      { name: 'Tender Coconut Water', category: 'Beverages', quantity: 2, unit: 'bottles', reason: 'Stay hydrated through late-summer humidity.', priceEstimate: 60 },
      { name: 'Classic Lemonade', category: 'Beverages', quantity: 2, unit: 'pouches', reason: 'Cool citrus beverage.', priceEstimate: 35 },
      { name: 'Vanilla Ice Cream (700ml)', category: 'Frozen', quantity: 1, unit: 'tubs', reason: 'Sweet summer cooldown.', priceEstimate: 190 }
    ]
  },
  8: {
    seasonName: 'Late Monsoon / Autumn Transition',
    items: [
      { name: 'Fresh Apples', category: 'Produce', quantity: 1, unit: 'kg', reason: 'Early autumn apple harvest is crisp and fresh.', priceEstimate: 180 },
      { name: 'Classic Instant Coffee', category: 'Beverages', quantity: 1, unit: 'jars', reason: 'Cozy hot brews as breezes pick up.', priceEstimate: 320 },
      { name: 'Green Tea (25 Bags)', category: 'Beverages', quantity: 1, unit: 'boxes', reason: 'Seasonal immunity builder.', priceEstimate: 180 }
    ]
  },
  // Autumn (Oct - Nov)
  9: {
    seasonName: 'Autumn Harvest',
    items: [
      { name: 'Fresh Apples', category: 'Produce', quantity: 2, unit: 'kg', reason: 'Peak autumn crisp apples in season.', priceEstimate: 180 },
      { name: 'Organic Dark Chocolate', category: 'Snacks', quantity: 2, unit: 'bars', reason: 'Festive autumn sweet treat.', priceEstimate: 110 },
      { name: 'Whole Wheat Bread', category: 'Bakery', quantity: 1, unit: 'loaves', reason: 'Wholesome hearty loaves for cool mornings.', priceEstimate: 55 }
    ]
  },
  10: {
    seasonName: 'Autumn / Early Winter',
    items: [
      { name: 'Fresh Apples', category: 'Produce', quantity: 2, unit: 'kg', reason: 'Seasonal orchard harvest.', priceEstimate: 180 },
      { name: 'Classic Instant Coffee', category: 'Beverages', quantity: 1, unit: 'jars', reason: 'Warm winter wake-up essential.', priceEstimate: 320 },
      { name: 'Organic Dark Chocolate', category: 'Snacks', quantity: 2, unit: 'bars', reason: 'Rich comfort snack.', priceEstimate: 110 }
    ]
  },
  // Winter (Dec - Jan)
  11: {
    seasonName: 'Winter Season',
    items: [
      { name: 'Fresh Strawberries', category: 'Produce', quantity: 2, unit: 'boxes', reason: 'Winter strawberry season is here.', priceEstimate: 150 },
      { name: 'Classic Instant Coffee', category: 'Beverages', quantity: 1, unit: 'jars', reason: 'Essential hot morning beverage for cold mornings.', priceEstimate: 320 },
      { name: 'Organic Spinach', category: 'Produce', quantity: 2, unit: 'bunches', reason: 'Fresh winter greens for nutritious meals.', priceEstimate: 50 }
    ]
  },
  0: {
    seasonName: 'Winter Season',
    items: [
      { name: 'Fresh Strawberries', category: 'Produce', quantity: 2, unit: 'boxes', reason: 'Sweet winter strawberries at peak harvest.', priceEstimate: 150 },
      { name: 'Classic Instant Coffee', category: 'Beverages', quantity: 1, unit: 'jars', reason: 'Cozy hot coffee for chilly mornings.', priceEstimate: 320 },
      { name: 'Organic Spinach', category: 'Produce', quantity: 2, unit: 'bunches', reason: 'Nutritious winter leafy greens.', priceEstimate: 50 },
      { name: 'Green Tea (25 Bags)', category: 'Beverages', quantity: 1, unit: 'boxes', reason: 'Warm healthy immunity infusion.', priceEstimate: 180 }
    ]
  }
};

export function getSeasonalRecommendations(month = new Date().getMonth()) {
  const rule = SEASONAL_RULES[month] || SEASONAL_RULES[7]; // default to late summer if undefined
  return {
    seasonName: rule.seasonName,
    items: rule.items
  };
}

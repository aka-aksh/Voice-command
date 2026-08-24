import type { Product } from '../types';

export const LOCAL_PRODUCTS: Product[] = [
  // Dairy & Alternatives
  { id: 'p1', name: 'Fresh Milk', brand: 'Amul', category: 'Dairy', price: 65, unit: 'liters', tags: ['milk', 'dairy', 'beverage', 'calcium'], inStock: true },
  { id: 'p2', name: 'Organic Milk', brand: 'Organic Tattva', category: 'Dairy', price: 95, unit: 'liters', tags: ['milk', 'organic', 'dairy'], organic: true, inStock: true },
  { id: 'p3', name: 'Almond Milk', brand: 'Raw Pressery', category: 'Dairy Alternatives', price: 240, unit: 'liters', tags: ['milk', 'vegan', 'almond', 'dairy-free'], organic: true, inStock: true },
  { id: 'p4', name: 'Soy Milk', brand: 'Sofit', category: 'Dairy Alternatives', price: 135, unit: 'liters', tags: ['milk', 'vegan', 'soy', 'protein'], inStock: true },
  { id: 'p5', name: 'Salted Butter', brand: 'Amul', category: 'Dairy', price: 56, unit: 'packs', tags: ['butter', 'dairy', 'breakfast'], inStock: true },
  { id: 'p6', name: 'Organic Butter', brand: 'Organic India', category: 'Dairy', price: 120, unit: 'packs', tags: ['butter', 'organic', 'dairy'], organic: true, inStock: true },
  { id: 'p7', name: 'Vegan Butter', brand: 'WhiteCub', category: 'Dairy Alternatives', price: 180, unit: 'packs', tags: ['butter', 'vegan', 'plant-based'], inStock: true },
  { id: 'p8', name: 'Greek Yogurt', brand: 'Epigamia', category: 'Dairy', price: 60, unit: 'cups', tags: ['yogurt', 'curd', 'protein'], inStock: true },
  { id: 'p9', name: 'Cheddar Cheese', brand: 'Britannia', category: 'Dairy', price: 140, unit: 'packs', tags: ['cheese', 'dairy', 'cheddar'], inStock: true },

  // Bakery & Breakfast
  { id: 'p10', name: 'White Bread', brand: 'Modern', category: 'Bakery', price: 40, unit: 'loaves', tags: ['bread', 'bakery', 'breakfast'], inStock: true },
  { id: 'p11', name: 'Whole Wheat Bread', brand: 'English Oven', category: 'Bakery', price: 55, unit: 'loaves', tags: ['bread', 'wheat', 'healthy', 'bakery'], inStock: true },
  { id: 'p12', name: 'Organic Multigrain Bread', brand: 'The Baker’s Dozen', category: 'Bakery', price: 85, unit: 'loaves', tags: ['bread', 'multigrain', 'organic', 'bakery'], organic: true, inStock: true },
  { id: 'p13', name: 'Corn Flakes', brand: 'Kellogg\'s', category: 'Breakfast', price: 195, unit: 'boxes', tags: ['cereal', 'cornflakes', 'breakfast'], inStock: true },
  { id: 'p14', name: 'Rolled Oats', brand: 'Quaker', category: 'Breakfast', price: 175, unit: 'packs', tags: ['oats', 'healthy', 'breakfast', 'fiber'], inStock: true },
  { id: 'p15', name: 'Eggs (Pack of 6)', brand: 'Eggoz', category: 'Poultry', price: 75, unit: 'packs', tags: ['eggs', 'protein', 'breakfast'], inStock: true },
  { id: 'p16', name: 'Organic Eggs (Pack of 6)', brand: 'Happy Hens', category: 'Poultry', price: 130, unit: 'packs', tags: ['eggs', 'organic', 'free-range'], organic: true, inStock: true },

  // Fruits & Produce
  { id: 'p17', name: 'Fresh Apples', brand: 'Farm Fresh', category: 'Produce', price: 180, unit: 'kg', tags: ['apples', 'fruit', 'fresh'], inStock: true },
  { id: 'p18', name: 'Organic Apples', brand: 'Nature Fresh', category: 'Produce', price: 260, unit: 'kg', tags: ['apples', 'organic', 'fruit'], organic: true, inStock: true },
  { id: 'p19', name: 'Bananas', brand: 'Farm Fresh', category: 'Produce', price: 60, unit: 'dozen', tags: ['banana', 'fruit', 'potassium'], inStock: true },
  { id: 'p20', name: 'Fresh Tomatoes', brand: 'Farm Fresh', category: 'Produce', price: 40, unit: 'kg', tags: ['tomatoes', 'vegetables', 'fresh'], inStock: true },
  { id: 'p21', name: 'Organic Spinach', brand: 'Nature Fresh', category: 'Produce', price: 50, unit: 'bunches', tags: ['spinach', 'organic', 'greens'], organic: true, inStock: true },
  { id: 'p22', name: 'Sweet Watermelon', brand: 'Farm Fresh', category: 'Produce', price: 90, unit: 'pieces', tags: ['watermelon', 'summer', 'fruit'], inStock: true },
  { id: 'p23', name: 'Fresh Strawberries', brand: 'Mahabaleshwar Fresh', category: 'Produce', price: 150, unit: 'boxes', tags: ['strawberries', 'berries', 'winter'], inStock: true },

  // Personal Care & Hygiene
  { id: 'p24', name: 'MaxFresh Toothpaste', brand: 'Colgate', category: 'Personal Care', price: 120, unit: 'tubes', tags: ['toothpaste', 'oral-care', 'colgate'], inStock: true },
  { id: 'p25', name: 'Total Protection Toothpaste', brand: 'Colgate', category: 'Personal Care', price: 210, unit: 'tubes', tags: ['toothpaste', 'oral-care', 'colgate', 'teeth'], inStock: true },
  { id: 'p26', name: 'Ayurvedic Toothpaste', brand: 'Dabur Red', category: 'Personal Care', price: 110, unit: 'tubes', tags: ['toothpaste', 'ayurvedic', 'oral-care'], inStock: true },
  { id: 'p27', name: 'Sensodyne Rapid Relief', brand: 'Sensodyne', category: 'Personal Care', price: 290, unit: 'tubes', tags: ['toothpaste', 'sensitivity', 'oral-care'], inStock: true },
  { id: 'p28', name: 'Original Antiseptic Liquid', brand: 'Dettol', category: 'Personal Care', price: 175, unit: 'bottles', tags: ['antiseptic', 'dettol', 'hygiene'], inStock: true },
  { id: 'p29', name: 'Gentle Skin Cleanser', brand: 'Cetaphil', category: 'Personal Care', price: 420, unit: 'bottles', tags: ['skincare', 'cleanser', 'face'], inStock: true },

  // Beverages & Snacks
  { id: 'p30', name: 'Classic Instant Coffee', brand: 'Nescafe', category: 'Beverages', price: 320, unit: 'jars', tags: ['coffee', 'caffeine', 'beverage'], inStock: true },
  { id: 'p31', name: 'Green Tea (25 Bags)', brand: 'Tetley', category: 'Beverages', price: 180, unit: 'boxes', tags: ['tea', 'green-tea', 'healthy'], inStock: true },
  { id: 'p32', name: '100% Orange Juice', brand: 'Tropicana', category: 'Beverages', price: 140, unit: 'bottles', tags: ['juice', 'orange', 'tropicana', 'beverage'], inStock: true },
  { id: 'p33', name: 'Tender Coconut Water', brand: 'Paper Boat', category: 'Beverages', price: 60, unit: 'bottles', tags: ['coconut', 'summer', 'beverage', 'electrolytes'], inStock: true },
  { id: 'p34', name: 'Classic Lemonade', brand: 'Paper Boat', category: 'Beverages', price: 35, unit: 'pouches', tags: ['lemonade', 'summer', 'refreshing'], inStock: true },
  { id: 'p35', name: 'Tortilla Chips', brand: 'Doritos', category: 'Snacks', price: 50, unit: 'packs', tags: ['chips', 'party', 'snack', 'nachos'], inStock: true },
  { id: 'p36', name: 'Potato Chips', brand: 'Lay\'s', category: 'Snacks', price: 30, unit: 'packs', tags: ['chips', 'snack', 'party'], inStock: true },
  { id: 'p37', name: 'Organic Dark Chocolate', brand: 'Amul', category: 'Snacks', price: 110, unit: 'bars', tags: ['chocolate', 'dark-chocolate', 'dessert'], organic: true, inStock: true },
  { id: 'p38', name: 'Vanilla Ice Cream (700ml)', brand: 'Kwality Wall\'s', category: 'Frozen', price: 190, unit: 'tubs', tags: ['ice-cream', 'dessert', 'summer'], inStock: true },

  // Household & Pantry
  { id: 'p39', name: 'Basmati Rice (1kg)', brand: 'India Gate', category: 'Pantry', price: 145, unit: 'kg', tags: ['rice', 'grains', 'pantry'], inStock: true },
  { id: 'p40', name: 'Organic Olive Oil (500ml)', brand: 'Borges', category: 'Pantry', price: 480, unit: 'bottles', tags: ['oil', 'olive-oil', 'cooking', 'organic'], organic: true, inStock: true },
  { id: 'p41', name: 'Sunflower Cooking Oil (1L)', brand: 'Fortune', category: 'Pantry', price: 165, unit: 'liters', tags: ['oil', 'cooking', 'pantry'], inStock: true },
  { id: 'p42', name: 'Iodized Salt (1kg)', brand: 'Tata', category: 'Pantry', price: 28, unit: 'kg', tags: ['salt', 'pantry', 'seasoning'], inStock: true },
  { id: 'p43', name: 'Pure Refined Sugar (1kg)', brand: 'Madhur', category: 'Pantry', price: 55, unit: 'kg', tags: ['sugar', 'sweetener', 'pantry'], inStock: true },
  { id: 'p44', name: 'Dishwash Gel (500ml)', brand: 'Vim', category: 'Household', price: 115, unit: 'bottles', tags: ['dishwash', 'cleaning', 'household'], inStock: true },
  { id: 'p45', name: 'Surface Cleaner (1L)', brand: 'Lizol', category: 'Household', price: 215, unit: 'bottles', tags: ['cleaner', 'household', 'hygiene'], inStock: true },
  { id: 'p46', name: 'Trail Mix (200g)', brand: 'Nutty Gritties', category: 'Snacks', price: 250, unit: 'packs', tags: ['nuts', 'camping', 'energy', 'snack'], inStock: true },
  { id: 'p47', name: 'Roasting Marshmallows', brand: 'Campfire', category: 'Snacks', price: 180, unit: 'packs', tags: ['marshmallow', 'camping', 'sweet'], inStock: true },
  { id: 'p48', name: 'Energy Bars (Pack of 4)', brand: 'Yoga Bar', category: 'Snacks', price: 199, unit: 'packs', tags: ['energy-bar', 'camping', 'snack', 'workout'], inStock: true }
];

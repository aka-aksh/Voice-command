import type { CartItem, Language, PurchaseHistoryItem } from '../types';

const STORAGE_KEYS = {
  CART: 'intent_cart_items_v1',
  HISTORY: 'intent_cart_history_v1',
  LANGUAGE: 'intent_cart_lang_v1'
};

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// Seed realistic purchase history if none exists
export function getInitialPurchaseHistory(): PurchaseHistoryItem[] {
  const now = Date.now();
  return [
    {
      id: 'h1',
      name: 'Fresh Milk',
      purchaseDates: [
        now - 19 * ONE_DAY_MS,
        now - 13 * ONE_DAY_MS,
        now - 7 * ONE_DAY_MS
      ],
      averageIntervalDays: 6,
      typicalQuantity: 2,
      typicalUnit: 'liters'
    },
    {
      id: 'h2',
      name: 'Whole Wheat Bread',
      purchaseDates: [
        now - 15 * ONE_DAY_MS,
        now - 10 * ONE_DAY_MS,
        now - 5 * ONE_DAY_MS
      ],
      averageIntervalDays: 5,
      typicalQuantity: 1,
      typicalUnit: 'loaves'
    },
    {
      id: 'h3',
      name: 'Bananas',
      purchaseDates: [
        now - 21 * ONE_DAY_MS,
        now - 14 * ONE_DAY_MS,
        now - 8 * ONE_DAY_MS
      ],
      averageIntervalDays: 7,
      typicalQuantity: 1,
      typicalUnit: 'dozen'
    },
    {
      id: 'h4',
      name: 'Eggs (Pack of 6)',
      purchaseDates: [
        now - 30 * ONE_DAY_MS,
        now - 20 * ONE_DAY_MS,
        now - 10 * ONE_DAY_MS
      ],
      averageIntervalDays: 10,
      typicalQuantity: 2,
      typicalUnit: 'packs'
    }
  ];
}

export function loadCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to load cart from storage:', err);
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
  } catch (err) {
    console.warn('Failed to save cart to storage:', err);
  }
}

export function loadHistoryFromStorage(): PurchaseHistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) {
      const initial = getInitialPurchaseHistory();
      saveHistoryToStorage(initial);
      return initial;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to load history from storage:', err);
    return getInitialPurchaseHistory();
  }
}

export function saveHistoryToStorage(history: PurchaseHistoryItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (err) {
    console.warn('Failed to save history to storage:', err);
  }
}

export function recordPurchaseInHistory(items: CartItem[]): PurchaseHistoryItem[] {
  const currentHistory = loadHistoryFromStorage();
  const now = Date.now();

  for (const item of items) {
    const existing = currentHistory.find((h) => h.name.toLowerCase() === item.name.toLowerCase());
    if (existing) {
      existing.purchaseDates.push(now);
      existing.typicalQuantity = item.quantity;
      existing.typicalUnit = item.unit;
      
      // Recompute average interval
      if (existing.purchaseDates.length >= 2) {
        const sorted = [...existing.purchaseDates].sort((a, b) => a - b);
        let totalDays = 0;
        for (let i = 1; i < sorted.length; i++) {
          totalDays += (sorted[i] - sorted[i - 1]) / ONE_DAY_MS;
        }
        existing.averageIntervalDays = Math.max(1, Math.round(totalDays / (sorted.length - 1)));
      }
    } else {
      currentHistory.push({
        id: `h-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        name: item.name,
        purchaseDates: [now - 7 * ONE_DAY_MS, now],
        averageIntervalDays: 7,
        typicalQuantity: item.quantity,
        typicalUnit: item.unit
      });
    }
  }

  saveHistoryToStorage(currentHistory);
  return currentHistory;
}

export function loadLanguageFromStorage(): Language {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LANGUAGE) as Language;
    if (raw === 'en-IN' || raw === 'hi-IN' || raw === 'es-ES') {
      return raw;
    }
  } catch {}
  return 'en-IN';
}

export function saveLanguageToStorage(lang: Language): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  } catch {}
}

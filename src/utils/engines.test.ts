import { describe, expect, it } from 'vitest';
import { inferCategory, inferDefaultUnit } from './categoryMapper';
import { getHistoryRestockRecommendations, getSeasonalRecs, getContextRecs } from './recommendationEngine';
import { findSubstitutes } from './substituteEngine';
import { searchLocalProducts } from './searchEngine';
import type { PurchaseHistoryItem } from '../types';

describe('IntentCart Core Engines Test Suite', () => {
  describe('Category & Unit Mapper', () => {
    it('accurately categorizes standard grocery items', () => {
      expect(inferCategory('milk')).toBe('Dairy');
      expect(inferCategory('apples')).toBe('Produce');
      expect(inferCategory('bread')).toBe('Bakery');
      expect(inferCategory('toothpaste')).toBe('Personal Care');
      expect(inferCategory('instant coffee')).toBe('Beverages');
      expect(inferCategory('chips')).toBe('Snacks');
      expect(inferCategory('rice')).toBe('Pantry');
      expect(inferCategory('ice cream')).toBe('Frozen');
      expect(inferCategory('eggs')).toBe('Poultry');
    });

    it('infers natural grocery units', () => {
      expect(inferDefaultUnit('milk')).toBe('liters');
      expect(inferDefaultUnit('bread')).toBe('loaves');
      expect(inferDefaultUnit('apples')).toBe('kg');
      expect(inferDefaultUnit('eggs')).toBe('packs');
      expect(inferDefaultUnit('bananas')).toBe('dozen');
      expect(inferDefaultUnit('toothpaste')).toBe('tubes');
    });
  });

  describe('3-Pillar Recommendation Engine', () => {
    it('predicts restocking needs based on purchase intervals with explainable reasons', () => {
      const now = Date.now();
      const ONE_DAY_MS = 24 * 60 * 60 * 1000;
      
      const mockHistory: PurchaseHistoryItem[] = [
        {
          id: 'h1',
          name: 'Fresh Milk',
          purchaseDates: [
            now - 14 * ONE_DAY_MS,
            now - 8 * ONE_DAY_MS,
            now - 7 * ONE_DAY_MS // last purchased 7 days ago, cycle = 3.5 days -> overdue!
          ],
          averageIntervalDays: 4,
          typicalQuantity: 2,
          typicalUnit: 'liters'
        },
        {
          id: 'h2',
          name: 'Cooking Oil',
          purchaseDates: [
            now - 60 * ONE_DAY_MS,
            now - 30 * ONE_DAY_MS,
            now - 2 * ONE_DAY_MS // last purchased 2 days ago, cycle = 29 days -> not due!
          ],
          averageIntervalDays: 29,
          typicalQuantity: 1,
          typicalUnit: 'liters'
        }
      ];

      const recs = getHistoryRestockRecommendations(mockHistory);
      expect(recs.length).toBe(1);
      expect(recs[0].item).toBe('Fresh Milk');
      expect(recs[0].reason).toContain('Fresh Milk recommended because you usually buy it every');
    });

    it('generates seasonal recommendations based on month table', () => {
      const augRecs = getSeasonalRecs(7); // August
      expect(augRecs.seasonName).toBeDefined();
      expect(augRecs.recommendations.length).toBeGreaterThan(0);
      expect(augRecs.recommendations.some(r => r.item.toLowerCase().includes('watermelon') || r.item.toLowerCase().includes('coconut'))).toBe(true);
    });

    it('generates context-based recommendation bundles for events', () => {
      const campingRecs = getContextRecs('We are going camping this weekend');
      expect(campingRecs.length).toBeGreaterThan(0);
      expect(campingRecs.some(r => r.item.toLowerCase().includes('trail mix') || r.item.toLowerCase().includes('marshmallow'))).toBe(true);

      const guestsRecs = getContextRecs('Hosting guests tonight');
      expect(guestsRecs.length).toBeGreaterThan(0);
      expect(guestsRecs.some(r => r.item.toLowerCase().includes('coffee') || r.item.toLowerCase().includes('chips'))).toBe(true);
    });
  });

  describe('Substitute Engine', () => {
    it('returns valid substitutes for milk', () => {
      const res = findSubstitutes('milk');
      expect(res.alternatives.length).toBeGreaterThanOrEqual(2);
      expect(res.alternatives.some(a => a.name.toLowerCase().includes('almond') || a.name.toLowerCase().includes('soy'))).toBe(true);
      expect(res.explanation).toContain('alternatives');
    });

    it('returns valid substitutes for butter', () => {
      const res = findSubstitutes('butter');
      expect(res.alternatives.length).toBeGreaterThanOrEqual(2);
      expect(res.alternatives.some(a => a.name.toLowerCase().includes('vegan') || a.name.toLowerCase().includes('oil'))).toBe(true);
    });

    it('returns valid substitutes for bread', () => {
      const res = findSubstitutes('bread');
      expect(res.alternatives.length).toBeGreaterThanOrEqual(2);
      expect(res.alternatives.some(a => a.name.toLowerCase().includes('wheat') || a.name.toLowerCase().includes('multigrain'))).toBe(true);
    });
  });

  describe('Search & Filter Engine', () => {
    it('filters products by brand', () => {
      const colgateItems = searchLocalProducts({ brand: 'Colgate' });
      expect(colgateItems.length).toBeGreaterThanOrEqual(1);
      expect(colgateItems.every(p => p.brand.toLowerCase() === 'colgate')).toBe(true);
    });

    it('filters products by price range', () => {
      const under300 = searchLocalProducts({ query: 'toothpaste', maxPrice: 300 });
      expect(under300.length).toBeGreaterThanOrEqual(1);
      expect(under300.every(p => p.price <= 300)).toBe(true);

      const between100and500 = searchLocalProducts({ minPrice: 100, maxPrice: 500 });
      expect(between100and500.length).toBeGreaterThanOrEqual(1);
      expect(between100and500.every(p => p.price >= 100 && p.price <= 500)).toBe(true);
    });

    it('filters products by organic flag', () => {
      const organicApples = searchLocalProducts({ query: 'apples', organic: true });
      expect(organicApples.length).toBeGreaterThanOrEqual(1);
      expect(organicApples.every(p => p.organic === true)).toBe(true);
    });
  });
});

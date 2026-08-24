import { findContextBundle } from '../data/contexts';
import { getSeasonalRecommendations } from '../data/seasonal';
import type { PurchaseHistoryItem, Recommendation } from '../types';

export function getHistoryRestockRecommendations(history: PurchaseHistoryItem[]): Recommendation[] {
  const now = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  const recommendations: Recommendation[] = [];

  for (const item of history) {
    if (!item.purchaseDates || item.purchaseDates.length < 2) {
      continue;
    }

    // Sort dates ascending
    const sortedDates = [...item.purchaseDates].sort((a, b) => a - b);
    
    // Compute intervals in days
    let totalIntervalDays = 0;
    for (let i = 1; i < sortedDates.length; i++) {
      totalIntervalDays += (sortedDates[i] - sortedDates[i - 1]) / ONE_DAY_MS;
    }
    const avgInterval = Math.max(1, Math.round(totalIntervalDays / (sortedDates.length - 1)));
    
    // Days since last purchase
    const lastDate = sortedDates[sortedDates.length - 1];
    const daysSinceLast = Math.max(0, Math.floor((now - lastDate) / ONE_DAY_MS));

    // If due or overdue for restocking
    if (daysSinceLast >= avgInterval) {
      recommendations.push({
        id: `rec-hist-${item.id}`,
        type: 'history',
        item: item.name,
        quantity: item.typicalQuantity || 1,
        unit: item.typicalUnit || 'items',
        category: 'Pantry',
        reason: `${item.name} recommended because you usually buy it every ${avgInterval} days and it has been ${daysSinceLast} days since your last purchase.`
      });
    }
  }

  return recommendations;
}

export function getSeasonalRecs(month?: number): { seasonName: string; recommendations: Recommendation[] } {
  const { seasonName, items } = getSeasonalRecommendations(month);
  const recommendations: Recommendation[] = items.map((item, idx) => ({
    id: `rec-season-${idx}`,
    type: 'seasonal',
    item: item.name,
    quantity: item.quantity,
    unit: item.unit,
    category: item.category,
    priceEstimate: item.priceEstimate,
    reason: `In season for ${seasonName}: ${item.reason}`
  }));

  return { seasonName, recommendations };
}

export function getContextRecs(contextOrTranscript: string): Recommendation[] {
  const bundle = findContextBundle(contextOrTranscript);
  if (!bundle) return [];

  return bundle.items.map((item, idx) => ({
    id: `rec-ctx-${idx}`,
    type: 'context',
    item: item.name,
    quantity: item.quantity,
    unit: item.unit,
    category: item.category,
    priceEstimate: item.priceEstimate,
    reason: `${bundle.explanationTemplate(contextOrTranscript)} ${item.reason}`
  }));
}

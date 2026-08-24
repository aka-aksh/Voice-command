import { getProductSubstitutes } from '../data/substitutes';
import type { SubstituteResult } from '../types';

export function findSubstitutes(itemName: string): SubstituteResult {
  const result = getProductSubstitutes(itemName);
  if (result) {
    return result;
  }
  return {
    originalItem: itemName,
    alternatives: [],
    explanation: `No matching substitutes found for "${itemName}".`
  };
}

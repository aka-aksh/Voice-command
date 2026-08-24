export type Language = 'en-IN' | 'hi-IN' | 'es-ES';

export type VoiceState = 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SUCCESS' | 'ERROR';

export type Intent =
  | 'ADD'
  | 'REMOVE'
  | 'UPDATE'
  | 'SEARCH'
  | 'FILTER'
  | 'RECOMMEND'
  | 'RECOMMEND_RESTOCK'
  | 'SUBSTITUTE'
  | 'LIST_STATUS';

export interface ParsedCommand {
  rawText: string;
  intent: Intent;
  item?: string;
  quantity?: number;
  unit?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  category?: string;
  context?: string;
  organic?: boolean;
  language: Language;
  explanation: string;
  confidence: number;
}

export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: string;
  addedAt: number;
  priceEstimate?: number;
  brand?: string;
  organic?: boolean;
  source: 'voice' | 'manual' | 'recommendation' | 'substitute' | 'search';
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  unit: string;
  tags: string[];
  organic?: boolean;
  inStock: boolean;
  description?: string;
}

export interface PurchaseHistoryItem {
  id: string;
  name: string;
  purchaseDates: number[]; // epoch timestamps
  averageIntervalDays: number;
  typicalQuantity: number;
  typicalUnit: string;
}

export interface Recommendation {
  id: string;
  type: 'history' | 'seasonal' | 'context';
  item: string;
  quantity: number;
  unit: string;
  reason: string;
  category: string;
  brand?: string;
  priceEstimate?: number;
  tags?: string[];
}

export interface SubstituteOption {
  name: string;
  reason: string;
  category?: string;
  priceEstimate?: number;
}

export interface SubstituteResult {
  originalItem: string;
  alternatives: SubstituteOption[];
  explanation: string;
}

export interface StatusFeedback {
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  detail?: string;
}

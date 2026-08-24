import { describe, expect, it } from 'vitest';
import { parseCommand } from './commandParser';

describe('IntentCart Command Parser - Section 13 Test Suite', () => {
  describe('ADD Intent', () => {
    it('parses "Add milk"', () => {
      const res = parseCommand('Add milk');
      expect(res.intent).toBe('ADD');
      expect(res.item).toBe('milk');
      expect(res.quantity).toBe(1);
    });

    it('parses "Add two bottles of milk"', () => {
      const res = parseCommand('Add two bottles of milk');
      expect(res.intent).toBe('ADD');
      expect(res.item).toBe('milk');
      expect(res.quantity).toBe(2);
      expect(res.unit).toBe('bottles');
    });

    it('parses "I need five apples"', () => {
      const res = parseCommand('I need five apples');
      expect(res.intent).toBe('ADD');
      expect(res.item).toBe('apples');
      expect(res.quantity).toBe(5);
    });

    it('parses "I want to buy bread"', () => {
      const res = parseCommand('I want to buy bread');
      expect(res.intent).toBe('ADD');
      expect(res.item).toBe('bread');
      expect(res.quantity).toBe(1);
    });
  });

  describe('REMOVE Intent (including Negation)', () => {
    it('parses "Remove milk"', () => {
      const res = parseCommand('Remove milk');
      expect(res.intent).toBe('REMOVE');
      expect(res.item).toBe('milk');
    });

    it('parses "Delete apples"', () => {
      const res = parseCommand('Delete apples');
      expect(res.intent).toBe('REMOVE');
      expect(res.item).toBe('apples');
    });

    it('parses "I don\'t need bread" and MUST NOT trigger ADD', () => {
      const res = parseCommand("I don't need bread");
      expect(res.intent).toBe('REMOVE');
      expect(res.item).toBe('bread');
      expect(res.intent).not.toBe('ADD');
    });
  });

  describe('UPDATE Intent', () => {
    it('parses "Change apples to 3"', () => {
      const res = parseCommand('Change apples to 3');
      expect(res.intent).toBe('UPDATE');
      expect(res.item).toBe('apples');
      expect(res.quantity).toBe(3);
    });

    it('parses "Make milk quantity 2"', () => {
      const res = parseCommand('Make milk quantity 2');
      expect(res.intent).toBe('UPDATE');
      expect(res.item).toBe('milk');
      expect(res.quantity).toBe(2);
    });
  });

  describe('SEARCH Intent', () => {
    it('parses "Find organic apples"', () => {
      const res = parseCommand('Find organic apples');
      expect(res.intent).toBe('SEARCH');
      expect(res.item).toBe('apples');
      expect(res.organic).toBe(true);
    });

    it('parses "Find Colgate toothpaste"', () => {
      const res = parseCommand('Find Colgate toothpaste');
      expect(res.intent).toBe('SEARCH');
      expect(res.item).toBe('toothpaste');
      expect(res.brand).toBe('Colgate');
    });
  });

  describe('FILTER Intent', () => {
    it('parses "Find toothpaste under 300"', () => {
      const res = parseCommand('Find toothpaste under 300');
      expect(res.intent).toBe('FILTER');
      expect(res.item).toBe('toothpaste');
      expect(res.maxPrice).toBe(300);
    });

    it('parses "Find products between 100 and 500"', () => {
      const res = parseCommand('Find products between 100 and 500');
      expect(res.intent).toBe('FILTER');
      expect(res.minPrice).toBe(100);
      expect(res.maxPrice).toBe(500);
    });
  });

  describe('RECOMMEND Intent', () => {
    it('parses "What should I buy?"', () => {
      const res = parseCommand('What should I buy?');
      expect(res.intent).toBe('RECOMMEND');
    });

    it('parses "I\'m having guests tonight"', () => {
      const res = parseCommand("I'm having guests tonight");
      expect(res.intent).toBe('RECOMMEND');
      expect(res.context).toBe('guests');
    });

    it('parses "We\'re going camping"', () => {
      const res = parseCommand("We're going camping");
      expect(res.intent).toBe('RECOMMEND');
      expect(res.context).toBe('camping');
    });
  });

  describe('RECOMMEND_RESTOCK Intent', () => {
    it('parses "What am I likely to need?"', () => {
      const res = parseCommand('What am I likely to need?');
      expect(res.intent).toBe('RECOMMEND_RESTOCK');
    });
  });

  describe('SUBSTITUTE Intent', () => {
    it('parses "Suggest an alternative to milk"', () => {
      const res = parseCommand('Suggest an alternative to milk');
      expect(res.intent).toBe('SUBSTITUTE');
      expect(res.item).toBe('milk');
    });
  });

  describe('LIST_STATUS Intent', () => {
    it('parses "What\'s on my list?"', () => {
      const res = parseCommand("What's on my list?");
      expect(res.intent).toBe('LIST_STATUS');
    });
  });

  describe('Malformed and Edge Cases', () => {
    it('handles empty transcript gracefully', () => {
      const res = parseCommand('');
      expect(res.confidence).toBe(0);
      expect(res.explanation).toBeDefined();
    });

    it('handles garbled quantity safely', () => {
      const res = parseCommand('Add something');
      expect(res.intent).toBe('ADD');
      expect(res.quantity).toBe(1);
    });
  });
});

import type { Language, ParsedCommand } from '../types';
import { inferCategory, inferDefaultUnit } from './categoryMapper';

const NUMBER_WORDS: Record<string, number> = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  dozen: 12,
  'half a': 0.5,
  half: 0.5,
  // Hindi numbers (transliterated)
  ek: 1,
  do: 2,
  teen: 3,
  char: 4,
  paanch: 5,
  panch: 5,
  // Spanish numbers
  un: 1,
  una: 1,
  uno: 1,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  seis: 6
};

const KNOWN_UNITS = [
  'bottle', 'bottles',
  'liter', 'liters', 'litre', 'litres', 'l',
  'kg', 'kgs', 'kilogram', 'kilograms', 'kilo', 'kilos',
  'gram', 'grams', 'g', 'gm',
  'pack', 'packs', 'packet', 'packets',
  'box', 'boxes',
  'loaf', 'loaves',
  'piece', 'pieces', 'pcs',
  'dozen', 'dozens',
  'cup', 'cups',
  'can', 'cans',
  'jar', 'jars',
  'tube', 'tubes',
  'pouch', 'pouches',
  'tub', 'tubs',
  'bunch', 'bunches',
  'bar', 'bars'
];

const KNOWN_BRANDS = [
  'amul', 'organic tattva', 'raw pressery', 'sofit', 'organic india',
  'whitecub', 'epigamia', 'britannia', 'modern', 'english oven',
  'the baker’s dozen', 'kellogg\'s', 'kelloggs', 'quaker', 'eggoz',
  'happy hens', 'nature fresh', 'farm fresh', 'colgate', 'dabur red',
  'sensodyne', 'dettol', 'cetaphil', 'nescafe', 'tetley', 'tropicana',
  'paper boat', 'doritos', 'lay\'s', 'lays', 'kwality wall\'s',
  'india gate', 'borges', 'fortune', 'tata', 'madhur', 'vim', 'lizol',
  'nutty gritties', 'campfire', 'yoga bar'
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '') // remove apostrophes so "don't" -> "dont", "what's" -> "whats", "i'm" -> "im", "we're" -> "were"
    .replace(/[.,/#!$%^&*;:{}=\-_`~()?"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractQuantityAndUnit(text: string, fallbackItemName: string): { quantity: number; unit: string; cleanedText: string } {
  let cleaned = text;
  let quantity = 1;
  let unit = inferDefaultUnit(fallbackItemName);

  // 1. Check for numeric digits + optional unit, e.g., "2 bottles", "5 kg", "3"
  const digitUnitRegex = /\b(\d+(?:\.\d+)?)\s*([a-zA-Z]+)?\b/;
  const digitMatch = cleaned.match(digitUnitRegex);

  if (digitMatch) {
    const num = parseFloat(digitMatch[1]);
    const potentialUnit = digitMatch[2]?.toLowerCase();

    if (!isNaN(num)) {
      quantity = num;
      if (potentialUnit && KNOWN_UNITS.includes(potentialUnit)) {
        unit = potentialUnit;
        cleaned = cleaned.replace(digitMatch[0], ' ').trim();
      } else {
        cleaned = cleaned.replace(digitMatch[1], ' ').trim();
      }
      return { quantity, unit, cleanedText: cleaned.replace(/\s+/g, ' ') };
    }
  }

  // 2. Check for word numbers (e.g., "two bottles", "five apples")
  for (const [word, val] of Object.entries(NUMBER_WORDS)) {
    const wordRegex = new RegExp(`\\b${word}\\s+([a-zA-Z]+)?\\b`, 'i');
    const wordMatch = cleaned.match(wordRegex);

    if (wordMatch) {
      quantity = val;
      const potentialUnit = wordMatch[1]?.toLowerCase();
      if (potentialUnit && KNOWN_UNITS.includes(potentialUnit)) {
        unit = potentialUnit;
        cleaned = cleaned.replace(wordMatch[0], ' ').trim();
      } else {
        cleaned = cleaned.replace(new RegExp(`\\b${word}\\b`, 'i'), ' ').trim();
      }
      return { quantity, unit, cleanedText: cleaned.replace(/\s+/g, ' ') };
    }
  }

  return { quantity, unit, cleanedText: cleaned.replace(/\s+/g, ' ') };
}

function cleanItemName(rawItem: string): string {
  let item = rawItem.toLowerCase().trim();
  
  // Remove filler prefixes and suffixes
  const fillers = [
    /^of\s+/,
    /^the\s+/,
    /^some\s+/,
    /^a\s+/,
    /^an\s+/,
    /\s+please$/,
    /\s+to my list$/,
    /\s+to cart$/,
    /\s+in my cart$/,
    /\s+to the cart$/,
    /\s+to the list$/,
    /\s+from my list$/,
    /\s+from list$/,
    /\s+from cart$/,
    /\s+from the cart$/
  ];

  for (const filler of fillers) {
    item = item.replace(filler, '').trim();
  }

  // Strip unit words left behind in item name (e.g. "bottles of milk" -> "milk")
  for (const u of KNOWN_UNITS) {
    const unitPattern = new RegExp(`^${u}\\s+(?:of\\s+)?`, 'i');
    item = item.replace(unitPattern, '').trim();
  }

  return item.trim();
}

export function parseCommand(rawTranscript: string, language: Language = 'en-IN'): ParsedCommand {
  const rawText = rawTranscript.trim();
  const normalized = normalizeText(rawTranscript);

  // Handle empty or whitespace
  if (!normalized) {
    return {
      rawText,
      intent: 'LIST_STATUS',
      language,
      confidence: 0,
      explanation: 'No command detected. Please speak or type an instruction.'
    };
  }

  // -------------------------------------------------------------
  // PRIORITY 1: NEGATION / REMOVAL
  // Must NEVER fall through to ADD (e.g. "I don't need bread", "Delete apples")
  // -------------------------------------------------------------
  const negationPatterns = [
    /\b(?:i\s+)?dont\s+(?:need|want|buy)\s+(?:any\s+)?(.+)/i,
    /\b(?:do\s+not\s+(?:need|want|buy))\s+(?:any\s+)?(.+)/i,
    /\b(?:remove|delete|drop|discard|take\s+off|take\s+out)\s+(.+)/i,
    /\b(?:take\s+(.+)\s+off(?:\s+the\s+list|\s+my\s+list|\s+cart)?)/i,
    // Hindi removal patterns
    /\b(.+)\s+(?:hatao|nikal\s+do|mat\s+lao|nahi\s+chahiye)\b/i,
    /\b(?:hatao|nikalo)\s+(.+)/i,
    // Spanish removal patterns
    /\bno\s+necesito\s+(.+)/i,
    /\bno\s+quiero\s+(.+)/i,
    /\b(?:quitar|eliminar|borrar)\s+(.+)/i
  ];

  for (const pattern of negationPatterns) {
    const match = normalized.match(pattern);
    if (match) {
      let rawItem = match[1];
      if (pattern.source.includes('take\\s+(.+)\\s+off')) {
        rawItem = match[1];
      }
      const item = cleanItemName(rawItem);
      return {
        rawText,
        intent: 'REMOVE',
        item,
        language,
        confidence: 0.95,
        explanation: `Identified removal intent for "${item}".`
      };
    }
  }

  // -------------------------------------------------------------
  // PRIORITY 2: UPDATE
  // (e.g. "Change apples to 3", "Make milk quantity 2", "Update bread to 4")
  // -------------------------------------------------------------
  const updatePatterns = [
    /\bchange\s+(.+?)\s+(?:to|quantity\s+to|count\s+to)\s+(.+)/i,
    /\bmake\s+(.+?)\s+(?:quantity\s+|count\s+)?(?:to\s+)?(\d+|[a-zA-Z]+)\b/i,
    /\bupdate\s+(.+?)\s+(?:to|quantity\s+to)\s+(.+)/i,
    /\bset\s+(.+?)\s+(?:quantity\s+|to\s+)(.+)/i,
    // Hindi update
    /\b(.+?)\s+(?:ko\s+)?(\d+|[a-zA-Z]+)\s+(?:kar\s+do|karo)\b/i,
    // Spanish update
    /\bcambiar\s+(.+?)\s+a\s+(.+)/i
  ];

  for (const pattern of updatePatterns) {
    const match = normalized.match(pattern);
    if (match) {
      const itemRaw = match[1].replace(/\bquantity\b|\bcount\b/gi, '').trim();
      const qtyRaw = match[2].trim();
      
      const { quantity, unit } = extractQuantityAndUnit(qtyRaw, itemRaw);
      const item = cleanItemName(itemRaw);

      return {
        rawText,
        intent: 'UPDATE',
        item,
        quantity,
        unit,
        language,
        confidence: 0.92,
        explanation: `Updated quantity of "${item}" to ${quantity} ${unit}.`
      };
    }
  }

  // -------------------------------------------------------------
  // PRIORITY 3: SUBSTITUTE
  // (e.g. "Suggest an alternative to milk", "Substitute for butter", "What can I replace bread with")
  // -------------------------------------------------------------
  const substitutePatterns = [
    /\b(?:suggest\s+an?\s+)?alternative\s+(?:to|for)\s+(.+)/i,
    /\bsubstitute\s+(?:for|to)\s+(.+)/i,
    /\breplace\s+(.+?)(?:\s+with\s+.+)?$/i,
    /\bwhat\s+(?:is|are)\s+(?:a\s+)?substitute\s+for\s+(.+)/i,
    /\boptions\s+for\s+(.+)/i,
    // Hindi substitute
    /\b(.+)\s+ka\s+vikalp\b/i,
    // Spanish substitute
    /\balternativa\s+a\s+(.+)/i,
    /\bsustituto\s+de\s+(.+)/i
  ];

  for (const pattern of substitutePatterns) {
    const match = normalized.match(pattern);
    if (match) {
      const item = cleanItemName(match[1]);
      return {
        rawText,
        intent: 'SUBSTITUTE',
        item,
        language,
        confidence: 0.94,
        explanation: `Searching for healthier or dietary substitutes for "${item}".`
      };
    }
  }

  // -------------------------------------------------------------
  // PRIORITY 4: LIST STATUS
  // (e.g. "What's on my list?", "Show my cart", "Read my shopping list")
  // -------------------------------------------------------------
  const listStatusPatterns = [
    /\b(?:whats|what\s+is)\s+on\s+my\s+(?:list|cart)\b/i,
    /\bshow\s+(?:me\s+)?(?:my\s+)?(?:cart|list|items)\b/i,
    /\bread\s+(?:my\s+)?(?:list|cart)\b/i,
    /\bwhat\s+do\s+i\s+have\b/i,
    /\blist\s+status\b/i,
    // Hindi list status
    /\b(?:meri\s+)?list\s+mein\s+kya\s+hai\b/i,
    /\bcart\s+dikhao\b/i,
    // Spanish list status
    /\bque\s+hay\s+en\s+mi\s+lista\b/i,
    /\bmostrar\s+carrito\b/i
  ];

  for (const pattern of listStatusPatterns) {
    if (normalized.match(pattern)) {
      return {
        rawText,
        intent: 'LIST_STATUS',
        language,
        confidence: 0.95,
        explanation: 'Retrieving your current shopping list and cart summary.'
      };
    }
  }

  // -------------------------------------------------------------
  // PRIORITY 5: RECOMMEND_RESTOCK
  // (e.g. "What am I likely to need?", "What am I running low on?", "What do I usually buy?")
  // -------------------------------------------------------------
  const restockPatterns = [
    /\bwhat\s+am\s+i\s+(?:likely\s+to\s+need|running\s+low\s+on)\b/i,
    /\bwhat\s+do\s+i\s+usually\s+buy\b/i,
    /\brestock\s+(?:suggestions|needed|items|list)\b/i,
    /\bwhat\s+is\s+due\s+for\s+restock\b/i,
    /\bpredict\s+(?:my\s+)?(?:needs|groceries)\b/i,
    // Hindi restock
    /\bkya\s+khatam\s+hone\s+wala\s+hai\b/i
  ];

  for (const pattern of restockPatterns) {
    if (normalized.match(pattern)) {
      return {
        rawText,
        intent: 'RECOMMEND_RESTOCK',
        language,
        confidence: 0.93,
        explanation: 'Analyzing past purchase cycle patterns to predict items you are running low on.'
      };
    }
  }

  // -------------------------------------------------------------
  // PRIORITY 6: RECOMMEND (Context-based / Seasonal / General)
  // (e.g. "What should I buy?", "I'm having guests tonight", "We're going camping", "Party snacks")
  // -------------------------------------------------------------
  const recommendGeneralPatterns = [
    /\bwhat\s+should\s+i\s+buy\b/i,
    /\bwhat\s+to\s+buy\b/i,
    /\bgive\s+me\s+recommendations\b/i,
    /\bsuggest\s+something\b/i,
    /\bseasonal\s+recommendations\b/i,
    /\bwhat(?:s|\s+is)\s+in\s+season\b/i,
    // Hindi & Spanish general recommendations
    /\bkya\s+khareedna\s+chahiye\b/i,
    /\bque\s+debo\s+comprar\b/i
  ];

  for (const pattern of recommendGeneralPatterns) {
    if (normalized.match(pattern)) {
      return {
        rawText,
        intent: 'RECOMMEND',
        language,
        confidence: 0.9,
        explanation: 'Generating context-aware, seasonal, and purchase history recommendations.'
      };
    }
  }

  // Check for specific context keywords
  const contextTriggers: Record<string, string[]> = {
    guests: ['guest', 'guests', 'hosting', 'friends coming', 'friends over'],
    party: ['party', 'party tonight', 'celebration', 'gathering'],
    camping: ['camping', 'going camping', 'camp', 'hiking', 'outdoor trip'],
    breakfast: ['breakfast', 'brunch', 'morning meal'],
    'movie night': ['movie night', 'movie', 'binge watch'],
    travel: ['travel', 'road trip', 'travelling', 'traveling'],
    workout: ['workout', 'gym', 'exercise', 'training']
  };

  for (const [ctxName, triggers] of Object.entries(contextTriggers)) {
    if (triggers.some((trigger) => normalized.includes(trigger))) {
      return {
        rawText,
        intent: 'RECOMMEND',
        context: ctxName,
        language,
        confidence: 0.94,
        explanation: `Detected "${ctxName}" context. Recommending curated essentials.`
      };
    }
  }

  // -------------------------------------------------------------
  // PRIORITY 7: FILTER & SEARCH
  // (e.g. "Find organic apples", "Find Colgate toothpaste", "Find toothpaste under 300", "Find products between 100 and 500")
  // -------------------------------------------------------------
  const isSearchOrFilter =
    /\b(?:find|search|search\s+for|show\s+me|look\s+for|filter|under|below|between|less\s+than)\b/i.test(normalized);

  if (isSearchOrFilter) {
    let minPrice: number | undefined;
    let maxPrice: number | undefined;
    let organic = false;
    let brand: string | undefined;

    // Price range: "between 100 and 500"
    const betweenMatch = normalized.match(/\bbetween\s+(\d+)\s+and\s+(\d+)\b/i);
    if (betweenMatch) {
      minPrice = parseFloat(betweenMatch[1]);
      maxPrice = parseFloat(betweenMatch[2]);
    } else {
      // Under / below / less than: "under 300"
      const underMatch = normalized.match(/\b(?:under|below|less\s+than|max)\s+(\d+)\b/i);
      if (underMatch) {
        maxPrice = parseFloat(underMatch[1]);
      }
      // Above / min: "above 100"
      const aboveMatch = normalized.match(/\b(?:above|more\s+than|min)\s+(\d+)\b/i);
      if (aboveMatch) {
        minPrice = parseFloat(aboveMatch[1]);
      }
    }

    if (/\borganic\b/i.test(normalized)) {
      organic = true;
    }

    // Detect known brand
    for (const b of KNOWN_BRANDS) {
      if (new RegExp(`\\b${b}\\b`, 'i').test(normalized)) {
        brand = b.charAt(0).toUpperCase() + b.slice(1);
        break;
      }
    }

    // Extract item query
    let queryItem = normalized
      .replace(/\b(?:find|search\s+for|search|show\s+me|look\s+for|filter|products|items)\b/gi, '')
      .replace(/\bbetween\s+\d+\s+and\s+\d+\b/gi, '')
      .replace(/\b(?:under|below|less\s+than|above|more\s+than)\s+\d+\b/gi, '')
      .replace(/\borganic\b/gi, '')
      .trim();

    if (brand) {
      queryItem = queryItem.replace(new RegExp(`\\b${brand}\\b`, 'gi'), '').trim();
    }

    const cleanedItem = cleanItemName(queryItem);
    const isFilter = minPrice !== undefined || maxPrice !== undefined || /\bfilter\b/i.test(normalized);

    return {
      rawText,
      intent: isFilter ? 'FILTER' : 'SEARCH',
      item: cleanedItem || undefined,
      brand,
      minPrice,
      maxPrice,
      organic: organic || undefined,
      category: cleanedItem ? inferCategory(cleanedItem) : undefined,
      language,
      confidence: 0.9,
      explanation: isFilter
        ? `Filtering products${cleanedItem ? ` matching "${cleanedItem}"` : ''}${brand ? ` by brand ${brand}` : ''}${organic ? ' (organic)' : ''}${maxPrice ? ` under ₹${maxPrice}` : ''}${minPrice ? ` above ₹${minPrice}` : ''}.`
        : `Searching catalog for "${brand ? `${brand} ` : ''}${cleanedItem || ''}${organic ? ' (organic)' : ''}".`
    };
  }

  // -------------------------------------------------------------
  // PRIORITY 8: ADD (Fallback for add/need/want/buy/put on list)
  // (e.g. "Add milk", "Add two bottles of milk", "I need five apples", "I want to buy bread")
  // -------------------------------------------------------------
  let addPhrase = normalized
    .replace(/\b(?:please\s+)?(?:can\s+you\s+)?(?:i\s+need\s+to\s+buy|i\s+want\s+to\s+buy|i\s+need|i\s+want|add|buy|get|put|insert)\b/gi, ' ')
    .replace(/\b(?:to\s+(?:my\s+)?(?:list|cart)|on\s+(?:my\s+)?(?:list|cart))\b/gi, ' ')
    // Hindi add phrases
    .replace(/\b(?:jodo|daalo|lao|chahiye)\b/gi, ' ')
    // Spanish add phrases
    .replace(/\b(?:agregar|anadir|comprar|poner)\b/gi, ' ')
    .trim();

  let organic = false;
  if (/\borganic\b/i.test(addPhrase)) {
    organic = true;
    addPhrase = addPhrase.replace(/\borganic\b/gi, ' ').trim();
  }

  let brand: string | undefined;
  for (const b of KNOWN_BRANDS) {
    if (new RegExp(`\\b${b}\\b`, 'i').test(addPhrase)) {
      brand = b.charAt(0).toUpperCase() + b.slice(1);
      addPhrase = addPhrase.replace(new RegExp(`\\b${b}\\b`, 'gi'), ' ').trim();
      break;
    }
  }

  // Extract quantity & unit
  const { quantity, unit, cleanedText } = extractQuantityAndUnit(addPhrase, addPhrase);
  const item = cleanItemName(cleanedText);

  if (!item) {
    return {
      rawText,
      intent: 'ADD',
      language,
      confidence: 0.2,
      explanation: 'Could not identify item name to add.'
    };
  }

  const category = inferCategory(item);

  return {
    rawText,
    intent: 'ADD',
    item,
    quantity,
    unit,
    brand,
    organic: organic || undefined,
    category,
    language,
    confidence: 0.95,
    explanation: `Added ${quantity} ${unit} of ${organic ? 'organic ' : ''}${brand ? `${brand} ` : ''}${item} to ${category}.`
  };
}

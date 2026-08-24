# IntentCart — Context-Aware Voice Shopping Assistant

IntentCart is a mobile-first, voice-first intelligent shopping assistant that converts natural-language speech and text commands into structured shopping list actions using deterministic, context-aware intent understanding, entity extraction, and explainable decision-making.

Every action IntentCart takes is explained clearly to the user (e.g., *"Milk recommended because you usually buy it every 6 days and it has been 7 days since your last purchase."*).

---

## 🚀 Key Features

1. **Voice-First & First-Class Text Input**:
   - Web Speech API integration (`SpeechRecognition` / `webkitSpeechRecognition`) with animated mic feedback and live interim transcript rendering.
   - Text input command bar is a first-class, always-available input method with zero degradation if speech recognition is unavailable.

2. **Deterministic Priority-Based Intent Engine**:
   - Parses intents without external paid LLMs: `ADD`, `REMOVE`, `UPDATE`, `SEARCH`, `FILTER`, `RECOMMEND`, `RECOMMEND_RESTOCK`, `SUBSTITUTE`, and `LIST_STATUS`.
   - Priority-ordered matching ensures negation phrases (e.g., *"I don't need bread"*) never trigger accidental additions.
   - Word numbers (`"two"`, `"five"`, `"dozen"`) and standard grocery units (`"bottles"`, `"liters"`, `"kg"`, `"loaves"`) extracted automatically.

3. **3-Pillar Recommendation Engine**:
   - **History-Based Restock Predictor**: Computes the average purchase interval across past purchases. If `daysSinceLastPurchase >= averageInterval`, items are flagged for restock with explicit interval and elapsed-day reasoning.
   - **Seasonal Recommendations**: Deterministic month-based calendar surfacing in-season produce and staples (e.g., Watermelon, Tender Coconut Water, Strawberries).
   - **Context-Driven Bundles**: Keyword triggers (*guests*, *camping*, *party*, *breakfast*, *movie night*, *travel*, *workout*) expand into curated essential kits.

4. **Product Substitutes & Dietary Alternatives**:
   - Static mapping providing healthy, dietary, and plant-based alternatives for items (e.g., Milk → Almond Milk, Soy Milk, Organic Milk; Butter → Vegan Butter, Olive Oil; Bread → Whole Wheat, Multigrain).

5. **Deterministic Catalog & Filter Engine**:
   - 40+ local items across Dairy, Produce, Bakery, Beverages, Snacks, Personal Care, and Pantry.
   - Filters by brand (e.g., *Amul*, *Colgate*, *Tropicana*), price constraints (*under 300*, *between 100 and 500*), and organic certification.
   - Additive Open Food Facts external lookup with a strict 2.5s timeout and automatic fallback to local catalog.

6. **Explainability & Visual Feedback**:
   - Interactive breakdown card showing the parsed intent, extracted entities (`item`, `quantity`, `unit`, `brand`, `priceRange`, `organic`, `category`), confidence rating, and plain English explanation.
   - Distinct lifecycle states: `IDLE`, `LISTENING`, `PROCESSING`, `SUCCESS`, `ERROR`.

7. **Zero-Backend & Local Persistence**:
   - All cart items, purchase history timestamps, and language preferences persist locally in `localStorage`.

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite + PostCSS + Tailwind CSS v4
- **Icons**: Lucide React
- **Confetti**: Canvas Confetti
- **Testing**: Vitest (automated test suite)
- **Deployment**: Vercel / Static Hosting

---

## 🏛️ Architecture & Processing Pipeline

```
Voice / Text Input
       │
       ▼
Web Speech API / Keyboard Stream
       │
       ▼
Live Transcript Normalization (apostrophe & punctuation cleaning)
       │
       ▼
Deterministic Priority Parser
 ├── 1. Negation / Removal Patterns ("don't need", "remove", "delete")
 ├── 2. Update Patterns ("change X to Y", "make X quantity Y")
 ├── 3. Substitute Patterns ("alternative to X", "replace X")
 ├── 4. List Status ("what's on my list", "show cart")
 ├── 5. Restock Predictor ("what am I likely to need", "restock items")
 ├── 6. Context / Seasonals ("guests tonight", "going camping", "what to buy")
 ├── 7. Filter & Search ("find Colgate under 300", "organic apples")
 └── 8. Add Intent Fallback ("two bottles of milk", "five apples")
       │
       ▼
Entity & Unit Extraction (Item, Quantity, Unit, Brand, PriceRange, Organic)
       │
       ▼
Action Dispatcher (Cart Modifier / Modal Controller / Recommendation Filter)
       │
       ▼
Explainability & Status Feedback Rendering
```

---

## 🌐 Multilingual Support Details

IntentCart supports language selection across:
- **English (India)** (`en-IN`)
- **Hindi** (`hi-IN`)
- **Spanish** (`es-ES`)

*Note on Multilingual Scope:* Web Speech recognition uses the selected language for audio recognition. The parser includes native rule-based mappings and transliterated keyword bindings (e.g., Hindi: *"doodh"*, *"hatao"*, *"seb"*, *"chahiye"*; Spanish: *"leche"*, *"quitar"*, *"no necesito"*, *"comprar"*). English remains the primary baseline grammar.

---

## 📦 Local Development Setup

### Prerequisites
- Node.js `v18+` (tested on Node `v24.19.0`)
- npm `v9+`

### Installation & Execution
```bash
# Clone the repository
git clone https://github.com/<your-username>/intent-cart.git
cd intent-cart

# Install dependencies
npm install

# Run automated tests
npm test

# Start local dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 🧪 Automated Test Cases

The test suite in [`src/utils/commandParser.test.ts`](file:///C:/Users/akshj/.gemini/antigravity/scratch/intent-cart/src/utils/commandParser.test.ts) and [`src/utils/engines.test.ts`](file:///C:/Users/akshj/.gemini/antigravity/scratch/intent-cart/src/utils/engines.test.ts) validates:

| Intent Category | Test Input Example | Result Verified |
|---|---|---|
| **ADD** | `"Add milk"`, `"Add two bottles of milk"`, `"I need five apples"`, `"I want to buy bread"` | Parsed item, quantity (digits & words), and natural units |
| **REMOVE** | `"Remove milk"`, `"Delete apples"`, `"I don't need bread"` | Negation caught; guaranteed never to trigger ADD |
| **UPDATE** | `"Change apples to 3"`, `"Make milk quantity 2"` | Updates quantity without duplicating list item |
| **SEARCH** | `"Find organic apples"`, `"Find Colgate toothpaste"` | Filters by organic tag and brand |
| **FILTER** | `"Find toothpaste under 300"`, `"Find products between 100 and 500"` | Applies numeric price range constraints |
| **RECOMMEND** | `"What should I buy?"`, `"I'm having guests tonight"`, `"We're going camping"` | Generates seasonal and context-specific bundles |
| **RECOMMEND_RESTOCK**| `"What am I likely to need?"` | Restock cycle calculation with inline reasoning |
| **SUBSTITUTE** | `"Suggest an alternative to milk"` | Retrieves plant-based and dietary replacements |
| **LIST_STATUS** | `"What's on my list?"` | Formats and reads current cart state |
| **Malformed** | Empty strings, garbled numbers, unrecognized queries | Friendly error messages; no raw exceptions |

---

## 🔒 Security & Privacy

- No backend database or authentication required.
- No external LLM/AI APIs called at runtime.
- Zero API keys or secrets in the source code.
- Data stored strictly in browser client `localStorage`.

---

## 📱 Browser Compatibility

- **Speech Recognition**: Supported natively in Google Chrome, Microsoft Edge, Safari (iOS 14.5+), and Chromium-based mobile browsers.
- **Text Input Fallback**: 100% functional across all modern web and mobile browsers.

---

## 🔮 Known Limitations & Future Improvements

- Complex conjunctions combining multiple actions in a single spoken sentence (e.g., *"Add milk and remove eggs and find coffee"*) can be separated into sequential multi-command parsing.
- Offline voice recognition depends on browser engine capabilities (desktop Chrome handles this seamlessly).
- Future additions can include barcode scanning and export to external grocery delivery APIs.

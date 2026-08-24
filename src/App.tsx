import { useState, useEffect, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { StatusMessage } from './components/StatusMessage';
import { VoiceInputSection } from './components/VoiceInputSection';
import { ExplainabilityCard } from './components/ExplainabilityCard';
import { ShoppingList } from './components/ShoppingList';
import { SuggestionSection } from './components/SuggestionSection';
import { SearchResultsModal } from './components/SearchResultsModal';
import { SubstituteModal } from './components/SubstituteModal';
import { useVoiceRecognition } from './hooks/useVoiceRecognition';
import { parseCommand } from './utils/commandParser';
import { inferCategory, inferDefaultUnit } from './utils/categoryMapper';
import {
  getHistoryRestockRecommendations,
  getSeasonalRecs,
  getContextRecs
} from './utils/recommendationEngine';
import { findSubstitutes } from './utils/substituteEngine';
import {
  searchCatalogFromCommand,
  searchOpenFoodFactsAdditive
} from './utils/searchEngine';
import {
  loadCartFromStorage,
  saveCartToStorage,
  loadHistoryFromStorage,
  recordPurchaseInHistory,
  loadLanguageFromStorage,
  saveLanguageToStorage
} from './utils/storage';
import type {
  CartItem,
  Language,
  ParsedCommand,
  Product,
  PurchaseHistoryItem,
  Recommendation,
  StatusFeedback,
  SubstituteOption,
  SubstituteResult
} from './types';

export function App() {
  // App state
  const [language, setLanguage] = useState<Language>(() => loadLanguageFromStorage());
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadCartFromStorage());
  const [history, setHistory] = useState<PurchaseHistoryItem[]>(() => loadHistoryFromStorage());
  const [lastCommand, setLastCommand] = useState<ParsedCommand | null>(null);
  const [feedback, setFeedback] = useState<StatusFeedback | null>(null);
  
  // Modals & Dynamic Recommendations State
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchProducts, setSearchProducts] = useState<Product[]>([]);
  const [searchQueryDetails, setSearchQueryDetails] = useState<{
    query?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    organic?: boolean;
  }>({});

  const [substituteModalOpen, setSubstituteModalOpen] = useState(false);
  const [substituteData, setSubstituteData] = useState<SubstituteResult | null>(null);

  const [activeContextPrompt, setActiveContextPrompt] = useState<string>('');
  const [activeContextName, setActiveContextName] = useState<string | undefined>(undefined);

  // Sync cart to storage
  useEffect(() => {
    saveCartToStorage(cartItems);
  }, [cartItems]);

  // Sync language to storage
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    saveLanguageToStorage(newLang);
    setFeedback({
      type: 'info',
      message: `Switched voice & assistant language to ${newLang}.`
    });
  };

  // Recommendation computations
  const historyRecs = useMemo(() => getHistoryRestockRecommendations(history), [history]);
  const seasonalRecs = useMemo(() => getSeasonalRecs(), []);
  const contextRecs = useMemo(() => {
    if (!activeContextPrompt) return [];
    return getContextRecs(activeContextPrompt);
  }, [activeContextPrompt]);

  // -------------------------------------------------------------
  // Intent Execution Pipeline
  // -------------------------------------------------------------
  const executeCommand = useCallback(
    async (rawText: string) => {
      if (!rawText.trim()) {
        setFeedback({
          type: 'warning',
          message: 'Empty command received. Please speak or type your request.'
        });
        return;
      }

      const cmd = parseCommand(rawText, language);
      setLastCommand(cmd);

      switch (cmd.intent) {
        case 'ADD': {
          if (!cmd.item) {
            setFeedback({
              type: 'error',
              message: 'Could not detect an item name to add.',
              detail: 'Try saying: "Add 2 bottles of milk"'
            });
            break;
          }

          const existingIndex = cartItems.findIndex(
            (c) => c.name.toLowerCase() === cmd.item!.toLowerCase()
          );

          const qtyToAdd = cmd.quantity && cmd.quantity > 0 ? cmd.quantity : 1;
          const unit = cmd.unit || inferDefaultUnit(cmd.item);
          const category = cmd.category || inferCategory(cmd.item);

          if (existingIndex >= 0) {
            // Update quantity of existing item
            const updated = [...cartItems];
            updated[existingIndex].quantity += qtyToAdd;
            if (cmd.brand) updated[existingIndex].brand = cmd.brand;
            if (cmd.organic !== undefined) updated[existingIndex].organic = cmd.organic;
            setCartItems(updated);

            setFeedback({
              type: 'success',
              message: `Updated "${cmd.item}" in cart (now ${updated[existingIndex].quantity} ${updated[existingIndex].unit}).`,
              detail: cmd.explanation
            });
          } else {
            // Add new cart item
            const newItem: CartItem = {
              id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              name: cmd.item,
              quantity: qtyToAdd,
              unit,
              category,
              brand: cmd.brand,
              organic: cmd.organic,
              addedAt: Date.now(),
              priceEstimate: 60,
              source: 'voice'
            };
            setCartItems((prev) => [newItem, ...prev]);

            setFeedback({
              type: 'success',
              message: `Added ${qtyToAdd} ${unit} of "${cmd.item}" to ${category}.`,
              detail: cmd.explanation
            });
          }
          break;
        }

        case 'REMOVE': {
          if (!cmd.item) {
            setFeedback({
              type: 'error',
              message: 'Could not identify which item to remove.',
              detail: 'Try saying: "Remove milk" or "Delete apples"'
            });
            break;
          }

          const targetLower = cmd.item.toLowerCase();
          const found = cartItems.find((c) =>
            c.name.toLowerCase().includes(targetLower) || targetLower.includes(c.name.toLowerCase())
          );

          if (found) {
            setCartItems((prev) => prev.filter((c) => c.id !== found.id));
            setFeedback({
              type: 'info',
              message: `Removed "${found.name}" from your shopping list.`,
              detail: cmd.explanation
            });
          } else {
            setFeedback({
              type: 'warning',
              message: `"${cmd.item}" was not found in your cart.`,
              detail: 'Nothing was removed.'
            });
          }
          break;
        }

        case 'UPDATE': {
          if (!cmd.item) {
            setFeedback({
              type: 'error',
              message: 'Could not identify which item to update.'
            });
            break;
          }

          const targetLower = cmd.item.toLowerCase();
          const targetIndex = cartItems.findIndex((c) =>
            c.name.toLowerCase().includes(targetLower) || targetLower.includes(c.name.toLowerCase())
          );

          const newQty = cmd.quantity && cmd.quantity > 0 ? cmd.quantity : 1;
          const unit = cmd.unit || inferDefaultUnit(cmd.item);
          const category = cmd.category || inferCategory(cmd.item);

          if (targetIndex >= 0) {
            const updated = [...cartItems];
            updated[targetIndex].quantity = newQty;
            if (cmd.unit) updated[targetIndex].unit = cmd.unit;
            setCartItems(updated);

            setFeedback({
              type: 'success',
              message: `Changed "${updated[targetIndex].name}" quantity to ${newQty} ${updated[targetIndex].unit}.`,
              detail: cmd.explanation
            });
          } else {
            // If item not found, add it
            const newItem: CartItem = {
              id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              name: cmd.item,
              quantity: newQty,
              unit,
              category,
              addedAt: Date.now(),
              priceEstimate: 60,
              source: 'voice'
            };
            setCartItems((prev) => [newItem, ...prev]);

            setFeedback({
              type: 'info',
              message: `"${cmd.item}" was not in cart. Added with quantity ${newQty} ${unit}.`,
              detail: cmd.explanation
            });
          }
          break;
        }

        case 'SEARCH':
        case 'FILTER': {
          const localMatches = searchCatalogFromCommand(cmd);
          setSearchProducts(localMatches);
          setSearchQueryDetails({
            query: cmd.item,
            brand: cmd.brand,
            minPrice: cmd.minPrice,
            maxPrice: cmd.maxPrice,
            organic: cmd.organic
          });
          setSearchModalOpen(true);

          setFeedback({
            type: 'info',
            message:
              cmd.intent === 'FILTER'
                ? `Filtered catalog: ${localMatches.length} product(s) match.`
                : `Found ${localMatches.length} local catalog item(s) for "${cmd.item || 'search'}".`,
            detail: cmd.explanation
          });

          // Optional graceful additive external search (Open Food Facts)
          if (cmd.item) {
            searchOpenFoodFactsAdditive(cmd.item).then((externalMatches) => {
              if (externalMatches.length > 0) {
                setSearchProducts((prev) => {
                  const existingIds = new Set(prev.map((p) => p.name.toLowerCase()));
                  const uniqueAdditions = externalMatches.filter(
                    (em) => !existingIds.has(em.name.toLowerCase())
                  );
                  return [...prev, ...uniqueAdditions];
                });
              }
            });
          }
          break;
        }

        case 'RECOMMEND': {
          if (cmd.context) {
            setActiveContextPrompt(cmd.context);
            setActiveContextName(cmd.context.charAt(0).toUpperCase() + cmd.context.slice(1));
            setFeedback({
              type: 'success',
              message: `Generated custom recommendation kit for "${cmd.context}".`,
              detail: cmd.explanation
            });
          } else {
            setFeedback({
              type: 'info',
              message: 'Check out the smart recommendation panels below (Restock, Seasonal, & Contexts).',
              detail: cmd.explanation
            });
          }
          break;
        }

        case 'RECOMMEND_RESTOCK': {
          const restocks = getHistoryRestockRecommendations(history);
          setFeedback({
            type: 'info',
            message: `You have ${restocks.length} item(s) predicted due for restock based on purchase frequency.`,
            detail: cmd.explanation
          });
          break;
        }

        case 'SUBSTITUTE': {
          const itemToSub = cmd.item || 'milk';
          const subs = findSubstitutes(itemToSub);
          setSubstituteData(subs);
          setSubstituteModalOpen(true);

          setFeedback({
            type: 'info',
            message: `Found ${subs.alternatives.length} substitute options for "${itemToSub}".`,
            detail: subs.explanation
          });
          break;
        }

        case 'LIST_STATUS': {
          if (cartItems.length === 0) {
            setFeedback({
              type: 'info',
              message: 'Your shopping cart is currently empty.',
              detail: 'Tap the mic or type to add your first item!'
            });
          } else {
            const summary = cartItems
              .map((c) => `${c.quantity} ${c.unit} of ${c.name}`)
              .join(', ');
            setFeedback({
              type: 'success',
              message: `You have ${cartItems.length} item(s) on your list: ${summary}.`,
              detail: cmd.explanation
            });
          }
          break;
        }

        default:
          setFeedback({
            type: 'warning',
            message: `Command processed as ${cmd.intent}.`,
            detail: cmd.explanation
          });
      }
    },
    [cartItems, history, language]
  );

  // Hook up Speech Recognition
  const {
    voiceState,
    interimTranscript,
    finalTranscript,
    errorMessage,
    isSupported,
    startListening,
    stopListening
  } = useVoiceRecognition({
    language,
    onTranscriptComplete: (transcript) => {
      executeCommand(transcript);
    }
  });

  // Cart operations
  const handleIncrement = (id: string) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const handleDecrement = (id: string) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    const item = cartItems.find((c) => c.id === id);
    setCartItems((prev) => prev.filter((c) => c.id !== id));
    if (item) {
      setFeedback({
        type: 'info',
        message: `Removed "${item.name}" from shopping list.`
      });
    }
  };

  const handleClearAll = () => {
    setCartItems([]);
    setFeedback({
      type: 'info',
      message: 'Cleared all items from your shopping list.'
    });
  };

  const handleManualAdd = (name: string, quantity: number, unit: string, category: string) => {
    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name,
      quantity,
      unit,
      category,
      addedAt: Date.now(),
      priceEstimate: 50,
      source: 'manual'
    };
    setCartItems((prev) => [newItem, ...prev]);
    setFeedback({
      type: 'success',
      message: `Manually added ${quantity} ${unit} of "${name}" to ${category}.`
    });
  };

  const handleAddRecommendation = (rec: Recommendation) => {
    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: rec.item,
      quantity: rec.quantity,
      unit: rec.unit,
      category: rec.category,
      brand: rec.brand,
      addedAt: Date.now(),
      priceEstimate: rec.priceEstimate || 70,
      source: 'recommendation'
    };
    setCartItems((prev) => [newItem, ...prev]);
    setFeedback({
      type: 'success',
      message: `Added recommendation: ${rec.quantity} ${rec.unit} of "${rec.item}".`,
      detail: rec.reason
    });
  };

  const handleAddAllRecommendations = (recs: Recommendation[]) => {
    const newItems: CartItem[] = recs.map((rec) => ({
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: rec.item,
      quantity: rec.quantity,
      unit: rec.unit,
      category: rec.category,
      brand: rec.brand,
      addedAt: Date.now(),
      priceEstimate: rec.priceEstimate || 70,
      source: 'recommendation'
    }));

    setCartItems((prev) => [...newItems, ...prev]);
    setFeedback({
      type: 'success',
      message: `Added ${recs.length} recommended items to your cart!`
    });
  };

  const handleAddProductFromSearch = (product: Product) => {
    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: product.name,
      quantity: 1,
      unit: product.unit,
      category: product.category,
      brand: product.brand,
      organic: product.organic,
      addedAt: Date.now(),
      priceEstimate: product.price,
      source: 'search'
    };
    setCartItems((prev) => [newItem, ...prev]);
    setFeedback({
      type: 'success',
      message: `Added "${product.name}" (${product.brand}) to cart for ₹${product.price}.`
    });
  };

  const handleAddSubstitute = (alt: SubstituteOption) => {
    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: alt.name,
      quantity: 1,
      unit: inferDefaultUnit(alt.name),
      category: alt.category || inferCategory(alt.name),
      addedAt: Date.now(),
      priceEstimate: alt.priceEstimate || 80,
      source: 'substitute'
    };
    setCartItems((prev) => [newItem, ...prev]);
    setFeedback({
      type: 'success',
      message: `Added substitute "${alt.name}" to cart.`,
      detail: alt.reason
    });
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // Record in history & update intervals
    const updatedHistory = recordPurchaseInHistory(cartItems);
    setHistory(updatedHistory);
    setCartItems([]);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}

    setFeedback({
      type: 'success',
      message: 'Purchase completed! Restocking prediction cycles updated.',
      detail: 'Your purchase habits have been recorded to improve future restock suggestions.'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16 flex flex-col">
      {/* Top Sticky Header */}
      <Header
        language={language}
        onLanguageChange={handleLanguageChange}
        itemCount={cartItems.length}
        isVoiceSupported={isSupported}
      />

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-md mx-auto">
        {/* Status Message / Notification Banner */}
        <StatusMessage
          voiceState={voiceState}
          feedback={feedback}
          errorMessage={errorMessage}
          onDismissFeedback={() => setFeedback(null)}
        />

        {/* Central Voice & Text Input Section */}
        <VoiceInputSection
          voiceState={voiceState}
          interimTranscript={interimTranscript}
          finalTranscript={finalTranscript}
          isVoiceSupported={isSupported}
          onStartListening={startListening}
          onStopListening={stopListening}
          onSubmitText={executeCommand}
        />

        {/* Explainability Breakdown Card */}
        <ExplainabilityCard lastCommand={lastCommand} />

        {/* Active Shopping List */}
        <ShoppingList
          items={cartItems}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onRemove={handleRemoveItem}
          onClearAll={handleClearAll}
          onManualAdd={handleManualAdd}
          onCheckout={handleCheckout}
        />

        {/* Smart Recommendations Section (3 Pillars) */}
        <SuggestionSection
          historyRecs={historyRecs}
          seasonalRecs={seasonalRecs}
          contextRecs={contextRecs}
          currentContextName={activeContextName}
          onAddRecommendation={handleAddRecommendation}
          onAddAllRecommendations={handleAddAllRecommendations}
        />
      </main>

      {/* Modals */}
      <SearchResultsModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        products={searchProducts}
        searchQuery={searchQueryDetails.query}
        brand={searchQueryDetails.brand}
        minPrice={searchQueryDetails.minPrice}
        maxPrice={searchQueryDetails.maxPrice}
        organic={searchQueryDetails.organic}
        onAddToCart={handleAddProductFromSearch}
      />

      <SubstituteModal
        isOpen={substituteModalOpen}
        onClose={() => setSubstituteModalOpen(false)}
        substituteData={substituteData}
        onAddSubstitute={handleAddSubstitute}
      />

      {/* Footer info */}
      <footer className="text-center text-[11px] text-gray-400 py-4 max-w-md mx-auto">
        IntentCart • Context-Aware Voice Shopping Assistant
      </footer>
    </div>
  );
}

export default App;

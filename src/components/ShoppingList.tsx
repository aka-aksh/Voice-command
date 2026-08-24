import React, { useState } from 'react';
import { Plus, Minus, Trash2, ShoppingCart, Check, Sparkles, PlusCircle } from 'lucide-react';
import type { CartItem } from '../types';

interface ShoppingListProps {
  items: CartItem[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onManualAdd: (name: string, quantity: number, unit: string, category: string) => void;
  onCheckout: () => void;
}

export const ShoppingList: React.FC<ShoppingListProps> = ({
  items,
  onIncrement,
  onDecrement,
  onRemove,
  onClearAll,
  onManualAdd,
  onCheckout,
}) => {
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualName, setManualName] = useState('');
  const [manualQty, setManualQty] = useState('1');
  const [manualUnit, setManualUnit] = useState('items');
  const [manualCat, setManualCat] = useState('Produce');

  // Group items by category
  const categories = Array.from(new Set(items.map((item) => item.category)));

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualName.trim()) {
      const qty = parseFloat(manualQty) || 1;
      onManualAdd(manualName.trim(), qty, manualUnit, manualCat);
      setManualName('');
      setManualQty('1');
      setShowManualForm(false);
    }
  };

  const totalEstimatedPrice = items.reduce((acc, item) => {
    return acc + (item.priceEstimate || 50) * item.quantity;
  }, 0);

  return (
    <div className="px-4 py-2 max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <ShoppingCart className="w-4 h-4 text-emerald-600" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
            Your Shopping Cart ({items.length})
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setShowManualForm(!showManualForm)}
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5 mr-1" />
            {showManualForm ? 'Hide Form' : 'Manual Add'}
          </button>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-rose-500 hover:text-rose-700 font-medium cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Manual Add Form Accordion */}
      {showManualForm && (
        <form onSubmit={handleManualSubmit} className="mb-4 p-3 bg-white border border-gray-200 rounded-xl shadow-xs space-y-2.5">
          <p className="text-[11px] font-bold text-gray-600 uppercase">Manual Item Fallback Input</p>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Item name (e.g. Milk)"
              value={manualName}
              onChange={(e) => setManualName(e.target.value)}
              className="col-span-2 px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs"
              required
            />
            <input
              type="number"
              min="1"
              step="any"
              placeholder="Qty"
              value={manualQty}
              onChange={(e) => setManualQty(e.target.value)}
              className="px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs"
            />
            <select
              value={manualUnit}
              onChange={(e) => setManualUnit(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
            >
              <option value="items">items</option>
              <option value="liters">liters</option>
              <option value="kg">kg</option>
              <option value="loaves">loaves</option>
              <option value="bottles">bottles</option>
              <option value="packs">packs</option>
              <option value="boxes">boxes</option>
              <option value="dozen">dozen</option>
            </select>
            <select
              value={manualCat}
              onChange={(e) => setManualCat(e.target.value)}
              className="col-span-2 px-2 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
            >
              <option value="Produce">Produce</option>
              <option value="Dairy">Dairy</option>
              <option value="Bakery">Bakery</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Beverages">Beverages</option>
              <option value="Snacks">Snacks</option>
              <option value="Personal Care">Personal Care</option>
              <option value="Pantry">Pantry</option>
              <option value="Household">Household</option>
              <option value="General">General</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Add to List
          </button>
        </form>
      )}

      {/* Cart Content */}
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center border border-gray-200 shadow-2xs">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-500 mx-auto flex items-center justify-center mb-2">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-gray-800 text-sm">Your Cart is Empty</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
            Tap the mic button and say <span className="font-semibold text-gray-700">"Add two bottles of milk"</span> or select recommendations below.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {categories.map((category) => {
            const categoryItems = items.filter((item) => item.category === category);
            return (
              <div key={category} className="bg-white rounded-xl border border-gray-200 shadow-2xs overflow-hidden">
                <div className="px-3 py-1.5 bg-gray-50/90 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">{category}</span>
                  <span className="text-[10px] text-gray-400 font-medium">{categoryItems.length} items</span>
                </div>

                <div className="divide-y divide-gray-100">
                  {categoryItems.map((item) => (
                    <div key={item.id} className="p-3 flex items-center justify-between hover:bg-gray-50/50 transition-all">
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="flex items-center space-x-1.5">
                          <p className="text-xs font-bold text-gray-900 truncate capitalize">{item.name}</p>
                          {item.organic && (
                            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                              ORG
                            </span>
                          )}
                          {item.brand && (
                            <span className="px-1.5 py-0.2 rounded text-[9px] font-medium bg-purple-50 text-purple-700 border border-purple-200">
                              {item.brand}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-[11px] text-gray-500 mt-0.5">
                          <span>
                            {item.quantity} {item.unit}
                          </span>
                          {item.priceEstimate && (
                            <>
                              <span>•</span>
                              <span className="text-emerald-700 font-medium">₹{item.priceEstimate * item.quantity}</span>
                            </>
                          )}
                          <span className="text-[10px] text-gray-400 capitalize">({item.source})</span>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center space-x-1.5 shrink-0">
                        <div className="flex items-center bg-gray-100 rounded-lg p-0.5 border border-gray-200">
                          <button
                            type="button"
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Decrease ${item.name}`}
                            className="w-6 h-6 rounded-md bg-white hover:bg-gray-200 flex items-center justify-center text-gray-700 shadow-2xs cursor-pointer active:scale-95"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onIncrement(item.id)}
                            aria-label={`Increase ${item.name}`}
                            className="w-6 h-6 rounded-md bg-white hover:bg-gray-200 flex items-center justify-center text-gray-700 shadow-2xs cursor-pointer active:scale-95"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="w-7 h-7 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Cart Summary & Checkout Action */}
          <div className="mt-4 p-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl shadow-md flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-emerald-100">Estimated Total ({items.length} items)</p>
              <p className="text-base font-extrabold tracking-tight">₹{totalEstimatedPrice}</p>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="px-4 py-2 bg-white text-emerald-700 hover:bg-emerald-50 rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-all transform active:scale-95 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Complete Purchase</span>
              <Sparkles className="w-3 h-3 text-amber-500" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

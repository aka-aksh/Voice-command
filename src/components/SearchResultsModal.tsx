import React from 'react';
import { Search, X, Plus, Check, ShieldCheck, Tag } from 'lucide-react';
import type { Product } from '../types';

interface SearchResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  searchQuery?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  organic?: boolean;
  onAddToCart: (product: Product) => void;
}

export const SearchResultsModal: React.FC<SearchResultsModalProps> = ({
  isOpen,
  onClose,
  products,
  searchQuery,
  brand,
  minPrice,
  maxPrice,
  organic,
  onAddToCart,
}) => {
  const [addedIds, setAddedIds] = React.useState<Set<string>>(new Set());

  if (!isOpen) return null;

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setAddedIds((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-gray-200 flex flex-col max-h-[85vh] animate-fadeIn">
        {/* Header */}
        <div className="p-3.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                Product Search & Filter
              </h3>
              <p className="text-[11px] text-gray-500 font-medium">
                {products.length} product{products.length === 1 ? '' : 's'} found
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search modal"
            className="w-8 h-8 rounded-lg bg-gray-200/80 hover:bg-gray-300 text-gray-600 flex items-center justify-center cursor-pointer transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter criteria summary */}
        <div className="px-3.5 py-2 bg-blue-50/50 border-b border-blue-100 flex flex-wrap gap-1 text-[11px]">
          {searchQuery && (
            <span className="px-2 py-0.5 rounded-md bg-white border border-blue-200 text-blue-800 font-medium">
              query: "{searchQuery}"
            </span>
          )}
          {brand && (
            <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 font-medium">
              brand: {brand}
            </span>
          )}
          {organic && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-medium flex items-center">
              <ShieldCheck className="w-3 h-3 mr-0.5" /> Organic Only
            </span>
          )}
          {(minPrice !== undefined || maxPrice !== undefined) && (
            <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-medium">
              price: {minPrice ? `₹${minPrice}` : '₹0'} - {maxPrice ? `₹${maxPrice}` : 'any'}
            </span>
          )}
        </div>

        {/* Product List */}
        <div className="p-3.5 overflow-y-auto space-y-2.5 flex-1">
          {products.length === 0 ? (
            <div className="text-center py-8">
              <Tag className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-gray-700">No products matched your exact filter.</p>
              <p className="text-[11px] text-gray-500 mt-1 max-w-xs mx-auto">
                Try widening your price range or searching with broader terms like "milk", "toothpaste", or "apples".
              </p>
            </div>
          ) : (
            products.map((product) => {
              const isAdded = addedIds.has(product.id);
              return (
                <div
                  key={product.id}
                  className="p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-xs transition-all flex items-center justify-between bg-white"
                >
                  <div className="flex-1 min-w-0 pr-2">
                    <div className="flex items-center space-x-1.5">
                      <h4 className="text-xs font-bold text-gray-900 truncate">{product.name}</h4>
                      {product.organic && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                          ORG
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-[11px] text-gray-500 mt-0.5">
                      <span className="font-medium text-gray-700">{product.brand}</span>
                      <span>•</span>
                      <span>{product.category}</span>
                      <span>•</span>
                      <span className="font-bold text-emerald-700">₹{product.price}</span>
                      <span className="text-[10px] text-gray-400">/{product.unit}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all shrink-0 cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs active:scale-95'
                    }`}
                  >
                    {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{isAdded ? 'Added' : 'Add to Cart'}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

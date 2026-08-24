import React from 'react';
import { RefreshCw, X, Plus, Check } from 'lucide-react';
import type { SubstituteOption, SubstituteResult } from '../types';

interface SubstituteModalProps {
  isOpen: boolean;
  onClose: () => void;
  substituteData: SubstituteResult | null;
  onAddSubstitute: (alt: SubstituteOption) => void;
}

export const SubstituteModal: React.FC<SubstituteModalProps> = ({
  isOpen,
  onClose,
  substituteData,
  onAddSubstitute,
}) => {
  const [addedNames, setAddedNames] = React.useState<Set<string>>(new Set());

  if (!isOpen || !substituteData) return null;

  const handleAdd = (alt: SubstituteOption) => {
    onAddSubstitute(alt);
    setAddedNames((prev) => new Set(prev).add(alt.name));
    setTimeout(() => {
      setAddedNames((prev) => {
        const next = new Set(prev);
        next.delete(alt.name);
        return next;
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-gray-200 flex flex-col max-h-[85vh] animate-fadeIn">
        {/* Header */}
        <div className="p-3.5 bg-indigo-50/80 border-b border-indigo-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                Product Substitutes & Alternatives
              </h3>
              <p className="text-[11px] text-indigo-700 font-medium">
                For: <span className="capitalize font-bold text-indigo-950">"{substituteData.originalItem}"</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close substitute modal"
            className="w-8 h-8 rounded-lg bg-gray-200/80 hover:bg-gray-300 text-gray-600 flex items-center justify-center cursor-pointer transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Explanation */}
        <div className="px-3.5 py-2.5 bg-indigo-50/30 border-b border-indigo-100 text-xs text-indigo-950 font-medium leading-relaxed">
          {substituteData.explanation}
        </div>

        {/* Alternatives List */}
        <div className="p-3.5 overflow-y-auto space-y-2.5 flex-1">
          {substituteData.alternatives.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6">
              No specific substitutes found for this item.
            </p>
          ) : (
            substituteData.alternatives.map((alt, idx) => {
              const isAdded = addedNames.has(alt.name);
              return (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-indigo-100 hover:border-indigo-300 hover:shadow-xs transition-all flex items-start justify-between bg-white space-x-2"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <h4 className="text-xs font-bold text-gray-900 capitalize">{alt.name}</h4>
                      {alt.category && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-medium bg-gray-100 text-gray-600">
                          {alt.category}
                        </span>
                      )}
                      {alt.priceEstimate && (
                        <span className="text-[11px] text-emerald-700 font-bold">₹{alt.priceEstimate}</span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-600 mt-1 leading-snug">
                      {alt.reason}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(alt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all shrink-0 cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs active:scale-95'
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

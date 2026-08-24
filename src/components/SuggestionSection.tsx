import React, { useState } from 'react';
import { Sparkles, History, Sun, Compass, Plus, PlusCircle, Check } from 'lucide-react';
import type { Recommendation } from '../types';

interface SuggestionSectionProps {
  historyRecs: Recommendation[];
  seasonalRecs: { seasonName: string; recommendations: Recommendation[] };
  contextRecs: Recommendation[];
  currentContextName?: string;
  onAddRecommendation: (rec: Recommendation) => void;
  onAddAllRecommendations: (recs: Recommendation[]) => void;
}

export const SuggestionSection: React.FC<SuggestionSectionProps> = ({
  historyRecs,
  seasonalRecs,
  contextRecs,
  currentContextName,
  onAddRecommendation,
  onAddAllRecommendations,
}) => {
  const [activeTab, setActiveTab] = useState<'history' | 'seasonal' | 'context'>(
    contextRecs.length > 0 ? 'context' : historyRecs.length > 0 ? 'history' : 'seasonal'
  );

  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const handleAdd = (rec: Recommendation) => {
    onAddRecommendation(rec);
    setAddedIds((prev) => new Set(prev).add(rec.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(rec.id);
        return next;
      });
    }, 1500);
  };

  return (
    <div className="px-4 py-3 max-w-md mx-auto">
      {/* Section Title */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center space-x-1.5">
          <Sparkles className="w-4 h-4 text-purple-600" />
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Smart Recommendations
          </h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100/90 p-1 rounded-xl text-xs mb-3 border border-gray-200">
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-1.5 rounded-lg font-semibold flex items-center justify-center space-x-1 transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'bg-white text-purple-700 shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Restock ({historyRecs.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('seasonal')}
          className={`flex-1 py-1.5 rounded-lg font-semibold flex items-center justify-center space-x-1 transition-all cursor-pointer ${
            activeTab === 'seasonal'
              ? 'bg-white text-amber-700 shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Seasonal</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('context')}
          className={`flex-1 py-1.5 rounded-lg font-semibold flex items-center justify-center space-x-1 transition-all cursor-pointer ${
            activeTab === 'context'
              ? 'bg-white text-emerald-700 shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Context {contextRecs.length > 0 ? `(${contextRecs.length})` : ''}</span>
        </button>
      </div>

      {/* Content based on Tab */}
      {activeTab === 'history' && (
        <div className="space-y-2">
          {historyRecs.length === 0 ? (
            <div className="bg-purple-50/50 rounded-xl p-4 text-center border border-purple-100 text-xs text-purple-900">
              <p className="font-medium">All usual pantry items are stocked!</p>
              <p className="text-[11px] text-purple-700 mt-0.5">As you complete purchases, restocking cycles will automatically update here.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] text-gray-500 font-medium">Predicted restocking based on your cycle</span>
                <button
                  type="button"
                  onClick={() => onAddAllRecommendations(historyRecs)}
                  className="text-[11px] font-bold text-purple-700 hover:text-purple-900 flex items-center cursor-pointer"
                >
                  <PlusCircle className="w-3 h-3 mr-1" /> Add All Due
                </button>
              </div>

              {historyRecs.map((rec) => {
                const isJustAdded = addedIds.has(rec.id);
                return (
                  <div
                    key={rec.id}
                    className="p-3 bg-white rounded-xl border border-purple-100 hover:border-purple-200 shadow-2xs transition-all flex items-start justify-between space-x-2"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs font-bold text-gray-900 capitalize">{rec.item}</span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-purple-100 text-purple-800">
                          {rec.quantity} {rec.unit}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-600 mt-1 leading-snug">
                        {rec.reason}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(rec)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all shrink-0 cursor-pointer ${
                        isJustAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 active:scale-95'
                      }`}
                    >
                      {isJustAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{isJustAdded ? 'Added' : 'Add'}</span>
                    </button>
                  </div>
                );
              })}
            </>
          )}
        </div>
      )}

      {activeTab === 'seasonal' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] text-amber-800 font-medium">
              Peak {seasonalRecs.seasonName} Produce & Staples
            </span>
            <button
              type="button"
              onClick={() => onAddAllRecommendations(seasonalRecs.recommendations)}
              className="text-[11px] font-bold text-amber-800 hover:text-amber-900 flex items-center cursor-pointer"
            >
              <PlusCircle className="w-3 h-3 mr-1" /> Add Season Bundle
            </button>
          </div>

          {seasonalRecs.recommendations.map((rec) => {
            const isJustAdded = addedIds.has(rec.id);
            return (
              <div
                key={rec.id}
                className="p-3 bg-white rounded-xl border border-amber-100 hover:border-amber-200 shadow-2xs transition-all flex items-start justify-between space-x-2"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs font-bold text-gray-900 capitalize">{rec.item}</span>
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-100 text-amber-800">
                      {rec.quantity} {rec.unit}
                    </span>
                    {rec.priceEstimate && (
                      <span className="text-[11px] text-gray-500 font-medium">₹{rec.priceEstimate}</span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-600 mt-1 leading-snug">
                    {rec.reason}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(rec)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all shrink-0 cursor-pointer ${
                    isJustAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 active:scale-95'
                  }`}
                >
                  {isJustAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  <span>{isJustAdded ? 'Added' : 'Add'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'context' && (
        <div className="space-y-2">
          {contextRecs.length === 0 ? (
            <div className="bg-emerald-50/50 rounded-xl p-4 text-center border border-emerald-100 text-xs text-emerald-900">
              <p className="font-semibold">No active event context triggered</p>
              <p className="text-[11px] text-emerald-700 mt-1">
                Try saying: <span className="font-bold">"I'm having guests tonight"</span>, <span className="font-bold">"We're going camping"</span>, or <span className="font-bold">"Party tonight"</span>!
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] text-emerald-800 font-medium">
                  {currentContextName ? `Context Pack: ${currentContextName}` : 'Context Suggestions'}
                </span>
                <button
                  type="button"
                  onClick={() => onAddAllRecommendations(contextRecs)}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center cursor-pointer"
                >
                  <PlusCircle className="w-3 h-3 mr-1" /> Add Full Pack
                </button>
              </div>

              {contextRecs.map((rec) => {
                const isJustAdded = addedIds.has(rec.id);
                return (
                  <div
                    key={rec.id}
                    className="p-3 bg-white rounded-xl border border-emerald-100 hover:border-emerald-200 shadow-2xs transition-all flex items-start justify-between space-x-2"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs font-bold text-gray-900 capitalize">{rec.item}</span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                          {rec.quantity} {rec.unit}
                        </span>
                        {rec.priceEstimate && (
                          <span className="text-[11px] text-gray-500 font-medium">₹{rec.priceEstimate}</span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-600 mt-1 leading-snug">
                        {rec.reason}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(rec)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all shrink-0 cursor-pointer ${
                        isJustAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 active:scale-95'
                      }`}
                    >
                      {isJustAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{isJustAdded ? 'Added' : 'Add'}</span>
                    </button>
                  </div>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
};

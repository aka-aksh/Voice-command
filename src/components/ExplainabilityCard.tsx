import React from 'react';
import { Bot, Tag, Compass, CheckCircle } from 'lucide-react';
import type { ParsedCommand } from '../types';

interface ExplainabilityCardProps {
  lastCommand: ParsedCommand | null;
}

export const ExplainabilityCard: React.FC<ExplainabilityCardProps> = ({ lastCommand }) => {
  if (!lastCommand) return null;

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case 'ADD':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'REMOVE':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      case 'UPDATE':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'SEARCH':
      case 'FILTER':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'RECOMMEND':
      case 'RECOMMEND_RESTOCK':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'SUBSTITUTE':
        return 'bg-indigo-100 text-indigo-800 border-indigo-300';
      case 'LIST_STATUS':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="mx-4 mb-4 max-w-md mx-auto">
      <div className="bg-white rounded-2xl p-3.5 border border-indigo-100 shadow-sm transition-all">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <div className="flex items-center space-x-1.5">
            <Bot className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-gray-800 tracking-wide uppercase">Assistant Decision Breakdown</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getIntentColor(lastCommand.intent)}`}>
              {lastCommand.intent}
            </span>
            <span className="text-[10px] font-medium text-gray-400">
              {Math.round(lastCommand.confidence * 100)}% conf
            </span>
          </div>
        </div>

        {/* Input & Explanation */}
        <div className="mt-2.5">
          <p className="text-[11px] text-gray-500 font-mono">
            <span className="text-gray-400">Prompt:</span> "{lastCommand.rawText}"
          </p>
          <div className="mt-1.5 p-2 bg-indigo-50/60 rounded-xl border border-indigo-100/80 flex items-start space-x-2">
            <CheckCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
            <p className="text-xs font-medium text-indigo-950 leading-snug">
              {lastCommand.explanation}
            </p>
          </div>
        </div>

        {/* Extracted Entities */}
        <div className="mt-3 pt-2.5 border-t border-gray-100">
          <div className="flex items-center space-x-1 mb-1.5">
            <Tag className="w-3 h-3 text-gray-400" />
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Extracted Entities:</span>
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {lastCommand.item && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-gray-100 text-gray-800 font-medium">
                <span className="text-gray-400 mr-1">item:</span> {lastCommand.item}
              </span>
            )}
            {lastCommand.quantity !== undefined && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-gray-100 text-gray-800 font-medium">
                <span className="text-gray-400 mr-1">qty:</span> {lastCommand.quantity} {lastCommand.unit || ''}
              </span>
            )}
            {lastCommand.brand && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-purple-50 text-purple-700 font-medium border border-purple-200">
                <span className="text-purple-400 mr-1">brand:</span> {lastCommand.brand}
              </span>
            )}
            {lastCommand.organic && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-emerald-50 text-emerald-700 font-medium border border-emerald-200">
                organic: true
              </span>
            )}
            {lastCommand.category && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-blue-50 text-blue-700 font-medium border border-blue-200">
                <span className="text-blue-400 mr-1">cat:</span> {lastCommand.category}
              </span>
            )}
            {lastCommand.context && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-amber-50 text-amber-700 font-medium border border-amber-200">
                <Compass className="w-2.5 h-2.5 mr-1" />
                <span className="text-amber-500 mr-1">context:</span> {lastCommand.context}
              </span>
            )}
            {lastCommand.minPrice !== undefined && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-gray-100 text-gray-800 font-medium">
                <span className="text-gray-400 mr-1">minPrice:</span> ₹{lastCommand.minPrice}
              </span>
            )}
            {lastCommand.maxPrice !== undefined && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-gray-100 text-gray-800 font-medium">
                <span className="text-gray-400 mr-1">maxPrice:</span> ₹{lastCommand.maxPrice}
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { ShoppingBag, Mic, Globe, Sparkles } from 'lucide-react';
import type { Language } from '../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  itemCount: number;
  isVoiceSupported: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  itemCount,
  isVoiceSupported,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-3 shadow-xs">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="font-bold text-gray-900 text-lg leading-tight">IntentCart</h1>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                <Sparkles className="w-2.5 h-2.5 mr-0.5" /> Voice AI
              </span>
            </div>
            <p className="text-[11px] text-gray-500 font-medium">Context-Aware Smart Assistant</p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center space-x-2">
          {/* Language Selector */}
          <div className="relative flex items-center bg-gray-100 rounded-lg p-1 text-xs border border-gray-200">
            <Globe className="w-3.5 h-3.5 text-gray-500 ml-1 mr-1" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-gray-700 font-medium text-xs pr-1 outline-none cursor-pointer"
              title="Select Voice Language"
            >
              <option value="en-IN">EN (India)</option>
              <option value="hi-IN">HI (हिंदी)</option>
              <option value="es-ES">ES (Español)</option>
            </select>
          </div>

          {/* Cart Badge */}
          <div className="flex items-center bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-lg text-xs border border-emerald-200">
            <span>{itemCount}</span>
            <span className="ml-1 text-[11px] font-normal text-emerald-600">items</span>
          </div>
        </div>
      </div>

      {/* Unsupported browser warning */}
      {!isVoiceSupported && (
        <div className="max-w-md mx-auto mt-2 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] flex items-center justify-between">
          <span className="flex items-center">
            <Mic className="w-3.5 h-3.5 mr-1.5 text-amber-600" />
            Speech API unavailable. Using first-class text input.
          </span>
        </div>
      )}
    </header>
  );
};

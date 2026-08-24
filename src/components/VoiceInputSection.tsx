import React, { useState } from 'react';
import { Mic, MicOff, Send, Sparkles, CornerDownLeft } from 'lucide-react';
import type { VoiceState } from '../types';

interface VoiceInputSectionProps {
  voiceState: VoiceState;
  interimTranscript: string;
  finalTranscript: string;
  isVoiceSupported: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  onSubmitText: (text: string) => void;
}

const SAMPLE_COMMANDS = [
  'Add two bottles of milk',
  "I don't need bread",
  'Change apples to 3',
  'Find Colgate toothpaste',
  'Find toothpaste under 300',
  'What should I buy?',
  'Suggest an alternative to milk',
  "What's on my list?"
];

export const VoiceInputSection: React.FC<VoiceInputSectionProps> = ({
  voiceState,
  interimTranscript,
  finalTranscript,
  isVoiceSupported,
  onStartListening,
  onStopListening,
  onSubmitText,
}) => {
  const [inputText, setInputText] = useState('');

  const isListening = voiceState === 'LISTENING';
  const isProcessing = voiceState === 'PROCESSING';

  const handleMicClick = () => {
    if (isListening) {
      onStopListening();
    } else {
      onStartListening();
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSubmitText(inputText.trim());
      setInputText('');
    }
  };

  const handleChipClick = (cmd: string) => {
    onSubmitText(cmd);
  };

  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      {/* Central Voice Button Container */}
      <div className="bg-gradient-to-b from-white to-gray-50/80 rounded-2xl p-4 border border-gray-200/90 shadow-sm flex flex-col items-center text-center">
        
        {/* Animated Mic Button */}
        <div className="relative flex items-center justify-center my-2">
          {/* Ripple rings when listening */}
          {isListening && (
            <>
              <div className="absolute w-24 h-24 rounded-full bg-emerald-400/30 animate-ping" />
              <div className="absolute w-28 h-28 rounded-full bg-emerald-300/20 animate-pulse" />
            </>
          )}

          <button
            onClick={handleMicClick}
            disabled={!isVoiceSupported || isProcessing}
            aria-label={isListening ? 'Stop listening' : 'Start voice recognition'}
            className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white transition-all transform active:scale-95 shadow-lg ${
              isListening
                ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/40 animate-pulse'
                : isProcessing
                ? 'bg-blue-500 hover:bg-blue-600 shadow-blue-500/40 cursor-wait'
                : 'bg-gradient-to-tr from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 shadow-emerald-500/30'
            } ${!isVoiceSupported ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            {isListening ? (
              <MicOff className="w-8 h-8 animate-bounce" />
            ) : (
              <Mic className="w-8 h-8" />
            )}
          </button>
        </div>

        {/* Status Callout */}
        <div className="mt-2 mb-1">
          <p className="font-semibold text-gray-800 text-sm">
            {isListening
              ? 'Listening to you...'
              : isProcessing
              ? 'Understanding command...'
              : isVoiceSupported
              ? 'Tap to Speak Command'
              : 'Voice Unavailable (Use Text Below)'}
          </p>
          <p className="text-[11px] text-gray-500">
            Natural voice commands for cart additions, removals, filters & recommendations
          </p>
        </div>

        {/* Live Transcript / Feedback Box */}
        {(interimTranscript || finalTranscript) && (
          <div className="w-full mt-3 p-3 rounded-xl bg-gray-900 text-white text-left font-mono text-xs shadow-inner transition-all border border-gray-800">
            <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1">
              <span>LIVE TRANSCRIPT</span>
              {isListening && <span className="text-emerald-400 animate-pulse">● LIVE</span>}
            </div>
            <p className="text-gray-100 leading-relaxed break-words">
              {finalTranscript}
              <span className="text-emerald-300 italic">{interimTranscript ? ` ${interimTranscript}...` : ''}</span>
            </p>
          </div>
        )}

        {/* Text Input Bar (First-Class Input) */}
        <form onSubmit={handleTextSubmit} className="w-full mt-4 flex items-center space-x-1.5">
          <div className="relative flex-1">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Or type here (e.g. 'Add 2 bottles of milk')"
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all shadow-xs"
            />
          </div>
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-xl text-xs font-semibold flex items-center justify-center transition-all shadow-xs shrink-0 cursor-pointer"
            title="Submit command"
          >
            <Send className="w-3.5 h-3.5 mr-1" />
            <CornerDownLeft className="w-3 h-3 opacity-70" />
          </button>
        </form>

        {/* Quick Suggestion Chips */}
        <div className="w-full mt-3.5 text-left">
          <div className="flex items-center space-x-1 mb-1.5">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span className="text-[11px] font-semibold text-gray-600 uppercase tracking-wider">Try Saying:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_COMMANDS.map((cmd, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleChipClick(cmd)}
                className="px-2.5 py-1 bg-white hover:bg-emerald-50 active:bg-emerald-100 border border-gray-200 hover:border-emerald-300 text-gray-700 text-[11px] rounded-lg transition-all shadow-2xs text-left cursor-pointer"
              >
                "{cmd}"
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

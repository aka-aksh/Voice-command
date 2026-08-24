import React from 'react';
import { AlertCircle, CheckCircle2, Loader2, Volume2, Info } from 'lucide-react';
import type { StatusFeedback, VoiceState } from '../types';

interface StatusMessageProps {
  voiceState: VoiceState;
  feedback: StatusFeedback | null;
  errorMessage: string | null;
  onDismissFeedback?: () => void;
}

export const StatusMessage: React.FC<StatusMessageProps> = ({
  voiceState,
  feedback,
  errorMessage,
}) => {
  // Priority 1: Direct Error Message
  if (errorMessage || voiceState === 'ERROR') {
    return (
      <div className="mx-4 mt-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start space-x-2 animate-fadeIn shadow-xs">
        <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-semibold">{errorMessage || 'An error occurred during voice recognition.'}</p>
          <p className="text-[11px] text-red-600 mt-0.5">You can always use the text command bar below.</p>
        </div>
      </div>
    );
  }

  // Priority 2: Voice State Listening or Processing
  if (voiceState === 'LISTENING') {
    return (
      <div className="mx-4 mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-center space-x-2.5 animate-pulse shadow-xs">
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </div>
        <Volume2 className="w-4 h-4 text-emerald-600" />
        <span className="font-semibold text-emerald-800">Listening... Speak your command clearly (e.g. "Add milk")</span>
      </div>
    );
  }

  if (voiceState === 'PROCESSING') {
    return (
      <div className="mx-4 mt-3 p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center space-x-2.5 shadow-xs">
        <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
        <span className="font-semibold text-blue-800">Processing intent & extracting entities...</span>
      </div>
    );
  }

  // Priority 3: Action Feedback Banner
  if (feedback) {
    const isSuccess = feedback.type === 'success';
    const isWarn = feedback.type === 'warning';
    const isError = feedback.type === 'error';

    const bgClass = isSuccess
      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
      : isWarn
      ? 'bg-amber-50 border-amber-200 text-amber-900'
      : isError
      ? 'bg-rose-50 border-rose-200 text-rose-900'
      : 'bg-blue-50 border-blue-200 text-blue-900';

    const iconClass = isSuccess
      ? 'text-emerald-600'
      : isWarn
      ? 'text-amber-600'
      : isError
      ? 'text-rose-600'
      : 'text-blue-600';

    return (
      <div className={`mx-4 mt-3 p-3 rounded-xl border ${bgClass} text-xs flex items-start space-x-2 shadow-xs transition-all`}>
        {isSuccess ? (
          <CheckCircle2 className={`w-4 h-4 ${iconClass} shrink-0 mt-0.5`} />
        ) : isWarn || isError ? (
          <AlertCircle className={`w-4 h-4 ${iconClass} shrink-0 mt-0.5`} />
        ) : (
          <Info className={`w-4 h-4 ${iconClass} shrink-0 mt-0.5`} />
        )}
        <div className="flex-1">
          <p className="font-semibold leading-snug">{feedback.message}</p>
          {feedback.detail && (
            <p className="text-[11px] opacity-80 mt-0.5 font-normal">{feedback.detail}</p>
          )}
        </div>
      </div>
    );
  }

  return null;
};

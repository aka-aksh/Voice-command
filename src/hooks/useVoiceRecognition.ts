import { useCallback, useEffect, useRef, useState } from 'react';
import type { Language, VoiceState } from '../types';

interface UseVoiceRecognitionOptions {
  language: Language;
  onTranscriptComplete: (transcript: string) => void;
}

export function useVoiceRecognition({ language, onTranscriptComplete }: UseVoiceRecognitionOptions) {
  const [voiceState, setVoiceState] = useState<VoiceState>('IDLE');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [finalTranscript, setFinalTranscript] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState<boolean>(true);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const activeRecognitionRef = useRef<any>(null);
  const isManuallyStoppingRef = useRef<boolean>(false);
  const languageRef = useRef<Language>(language);
  languageRef.current = language;

  // Check initial support
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
    }
  }, []);

  const stopListening = useCallback(() => {
    isManuallyStoppingRef.current = true;
    if (activeRecognitionRef.current) {
      try {
        activeRecognitionRef.current.stop();
      } catch {}
      activeRecognitionRef.current = null;
    }
    setVoiceState('IDLE');
    setInterimTranscript('');
  }, []);

  const startListening = useCallback(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      setErrorMessage('Voice recognition is not supported in this browser. Please use the text command bar.');
      setVoiceState('ERROR');
      return;
    }

    // Stop any existing active instance first
    if (activeRecognitionRef.current) {
      try {
        isManuallyStoppingRef.current = true;
        activeRecognitionRef.current.abort();
      } catch {}
      activeRecognitionRef.current = null;
    }

    setErrorMessage(null);
    setInterimTranscript('');
    setFinalTranscript('');
    isManuallyStoppingRef.current = false;

    // 1. Explicitly request microphone access if possible to ensure permission is granted
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Release stream tracks immediately so SpeechRecognition has full exclusive mic access
        stream.getTracks().forEach((track) => track.stop());
      } catch (micErr: any) {
        console.warn('Microphone permission issue:', micErr);
        if (micErr.name === 'NotAllowedError' || micErr.name === 'PermissionDeniedError') {
          setErrorMessage('Microphone access was denied. Please allow microphone permissions in your browser URL bar or use text input.');
          setVoiceState('ERROR');
          return;
        }
      }
    }

    // 2. Instantiate a fresh SpeechRecognition session
    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.lang = languageRef.current;

      recognition.onstart = () => {
        setVoiceState('LISTENING');
        setErrorMessage(null);
        setInterimTranscript('');
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptPiece = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            final += transcriptPiece;
          } else {
            interim += transcriptPiece;
          }
        }

        if (interim) {
          setInterimTranscript(interim);
        }

        if (final) {
          const cleanFinal = final.trim();
          setFinalTranscript(cleanFinal);
          setInterimTranscript('');
          setVoiceState('PROCESSING');
          onTranscriptComplete(cleanFinal);
        }
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onerror = (event: any) => {
        // Ignorable benign browser events
        if (event.error === 'aborted' || isManuallyStoppingRef.current) {
          setVoiceState('IDLE');
          return;
        }

        if (event.error === 'no-speech') {
          setVoiceState('IDLE');
          setErrorMessage('No speech detected. Please tap mic and speak clearly, or use text input.');
          return;
        }

        console.warn('SpeechRecognition error:', event.error);
        setVoiceState('ERROR');

        switch (event.error) {
          case 'not-allowed':
          case 'permission-denied':
            setErrorMessage('Microphone access was denied. Click the lock/permission icon in your browser URL bar to allow microphone access.');
            break;
          case 'network':
            setErrorMessage('Network connection to speech service failed. Please check internet connection or type below.');
            break;
          case 'language-not-supported':
            setErrorMessage(`The selected language is not supported by your browser speech engine. Switching to English or text input.`);
            break;
          default:
            setErrorMessage(`Voice input error (${event.error || 'unknown'}). Please tap mic again or use text input.`);
            break;
        }
      };

      recognition.onend = () => {
        activeRecognitionRef.current = null;
        isManuallyStoppingRef.current = false;
        setVoiceState((prev) => (prev === 'LISTENING' || prev === 'PROCESSING' ? 'IDLE' : prev));
      };

      activeRecognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn('Failed to start SpeechRecognition:', err);
      setErrorMessage('Could not initialize voice recording. Please use text input or check microphone permissions.');
      setVoiceState('ERROR');
    }
  }, [onTranscriptComplete]);

  const resetState = useCallback(() => {
    isManuallyStoppingRef.current = false;
    setVoiceState('IDLE');
    setErrorMessage(null);
    setInterimTranscript('');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (activeRecognitionRef.current) {
        try {
          isManuallyStoppingRef.current = true;
          activeRecognitionRef.current.abort();
        } catch {}
      }
    };
  }, []);

  return {
    voiceState,
    setVoiceState,
    interimTranscript,
    finalTranscript,
    errorMessage,
    isSupported,
    startListening,
    stopListening,
    resetState
  };
}

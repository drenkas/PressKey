import { useCallback, useRef } from "react";

// Hook for handling speechSynthesis
export function useSpeech() {
  const isSpeaking = useRef(false);

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;

    // Optional: Only allow speaking if not currently speaking to prevent overlap.
    // However, for single key-press responsiveness, it might be better to cancel previous.
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    // Tune rate/pitch a bit for better children game experience
    utterance.rate = 0.9;
    utterance.pitch = 1.1;

    utterance.onstart = () => {
      isSpeaking.current = true;
    };
    utterance.onend = () => {
      isSpeaking.current = false;
    };
    utterance.onerror = () => {
      isSpeaking.current = false;
    };

    window.speechSynthesis.speak(utterance);
  }, []);

  return { speak, isSpeaking: isSpeaking.current };
}

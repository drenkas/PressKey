import { useState, useCallback } from "react";

// Hook for generating random English uppercase letters
export function useLetterGenerator() {
  const [currentLetter, setCurrentLetter] = useState<string>("A");

  const generateLetter = useCallback(() => {
    // There are 26 letters in the English alphabet
    const charCode = Math.floor(Math.random() * 26) + 65; // 65 is 'A'
    setCurrentLetter(String.fromCharCode(charCode));
  }, []);

  return { currentLetter, generateLetter };
}

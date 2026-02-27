import { useEffect } from "react";

// Hook for listening to A-Z letter typing globally
export function useKeyListener(onKeyPress: (key: string) => void) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore modifier keys and functional keys
      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.key.length > 1 // Only accept single characters (e.g. not 'Shift', 'Backspace')
      ) {
        return;
      }

      // Normalize input to uppercase
      const normalizedKey = event.key.toUpperCase();

      // We only care about alphabetic keys A-Z for this trainer
      if (/^[A-Z]$/.test(normalizedKey)) {
        onKeyPress(normalizedKey);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onKeyPress]);
}

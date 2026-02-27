import { useState, useEffect, useCallback, useRef } from "react";
import confetti from "canvas-confetti";
import { useLetterGenerator } from "./hooks/useLetterGenerator";
import { useSpeech } from "./hooks/useSpeech";
import { useSounds } from "./hooks/useSounds";
import { useKeyListener } from "./hooks/useKeyListener";
import "./index.css";

type GameStatus = "idle" | "success" | "error";

function App() {
  const { currentLetter, generateLetter } = useLetterGenerator();
  const { speak } = useSpeech();
  const { playSuccess, playError, initAudio } = useSounds();
  const [status, setStatus] = useState<GameStatus>("idle");
  const [hasStarted, setHasStarted] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const startRound = useCallback(() => {
    generateLetter();
  }, [generateLetter]);

  // When current letter changes AND game is started, speak it
  useEffect(() => {
    if (hasStarted) {
      speak(`Press ${currentLetter}`);
    }
  }, [currentLetter, hasStarted, speak]);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (!hasStarted) {
        setHasStarted(true);
        initAudio();
        return; // The first key press just starts the game and enables audio
      }

      if (status !== "idle") return; // Ignore input while animating success/error

      if (key === currentLetter) {
        // Success
        setStatus("success");
        playSuccess();
        speak("Correct!");

        // Fire confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          zIndex: 100,
        });

        // Next letter after delay
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = window.setTimeout(() => {
          setStatus("idle");
          startRound();
        }, 1200);
      } else {
        // Error
        setStatus("error");
        playError();

        // Reset to idle after delay
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = window.setTimeout(() => {
          setStatus("idle");
        }, 600);
      }
    },
    [
      currentLetter,
      hasStarted,
      status,
      initAudio,
      playSuccess,
      playError,
      speak,
      startRound,
    ],
  );

  useKeyListener(handleKeyPress);

  const handleStartClick = () => {
    if (!hasStarted) {
      setHasStarted(true);
      initAudio();
      startRound();
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className={`app-container ${status}`}>
      <button className="fullscreen-btn" onClick={toggleFullscreen}>
        ⛶ Fullscreen
      </button>

      {!hasStarted ? (
        <div className="start-screen">
          <h1>Letter Key Trainer</h1>
          <button className="start-btn" onClick={handleStartClick}>
            Start Game
          </button>
          <p>Press any key or click Start</p>
        </div>
      ) : (
        <div className="game-screen">
          <div className="letter-display">
            <span className="uppercase">{currentLetter}</span>
            <span className="lowercase">{currentLetter.toLowerCase()}</span>

            {status === "error" && (
              <div className="indicator error-mark">❌</div>
            )}
            {status === "success" && (
              <div className="indicator success-mark">✅</div>
            )}
          </div>

          <div className="instruction">
            Press <strong>{currentLetter}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

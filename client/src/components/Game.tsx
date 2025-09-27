import { useEffect } from "react";
import { useGameState } from "../lib/stores/useGameState";
import { useAudio } from "../lib/stores/useAudio";
import { StartScreen } from "./StartScreen";
import { VictoryScreen } from "./VictoryScreen";
import { GameCanvas } from "./GameCanvas";

export function Game() {
  const { phase, start, restart } = useGameState();
  const { backgroundMusic, isMuted, toggleMute } = useAudio();

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
      if (e.key === 'r' || e.key === 'R') {
        if (phase === 'ended') {
          restart();
        }
      }
      if (e.key === ' ' || e.key === 'Enter') {
        if (phase === 'ready') {
          start();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [phase, toggleMute, restart, start]);

  // Handle background music
  useEffect(() => {
    if (backgroundMusic && phase === 'playing') {
      if (!isMuted) {
        backgroundMusic.play().catch(console.log);
      } else {
        backgroundMusic.pause();
      }
    } else if (backgroundMusic) {
      backgroundMusic.pause();
    }
  }, [backgroundMusic, phase, isMuted]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {phase === 'ready' && <StartScreen onStart={start} />}
      {phase === 'playing' && <GameCanvas />}
      {phase === 'victory' && <VictoryScreen onRestart={restart} />}
      
      {/* Mute button - always visible */}
      <button
        onClick={toggleMute}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          background: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          padding: '10px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
    </div>
  );
}

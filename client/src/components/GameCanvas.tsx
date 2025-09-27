import { useEffect, useRef } from "react";
import { GameEngine } from "../lib/gameEngine";
import { useGameState } from "../lib/stores/useGameState";
import { useAudio } from "../lib/stores/useAudio";

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameEngineRef = useRef<GameEngine | null>(null);
  const { end, victory } = useGameState();
  const { playHit, playSuccess, playJump } = useAudio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set up canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Create game engine
    const gameEngine = new GameEngine(canvas, {
      onGameOver: () => {
        playHit();
        setTimeout(() => end(), 500);
      },
      onVictory: () => {
        playSuccess();
        setTimeout(() => victory(), 1000);
      },
      onJump: () => {
        playJump();
      }
    });

    gameEngineRef.current = gameEngine;
    gameEngine.start();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gameEngine.handleResize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      gameEngine.stop();
    };
  }, [end, victory, playHit, playSuccess, playJump]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          background: 'linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%)'
        }}
      />
      
      {/* Game instructions overlay */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '15px',
        borderRadius: '10px',
        fontSize: '14px',
        maxWidth: '320px'
      }}>
        <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>Controls:</div>
        <div>← → Arrow keys: Move</div>
        <div>↑ Arrow key / Space: Jump</div>
        <div style={{ marginTop: '8px', color: '#ff9999' }}>
          <strong>Sacrifice Powers:</strong>
        </div>
        <div style={{ color: '#ff9999' }}>Q: Speed boost (costs 1 ❤️)</div>
        <div style={{ color: '#ff9999' }}>E: Jump boost (costs 1 ❤️)</div>
        <div style={{ marginTop: '10px', color: '#ffaa00' }}>
          🎯 Reach the princess at the end!
        </div>
        <div style={{ color: '#ff6666' }}>
          ⚠️ Avoid red demons and falling!
        </div>
      </div>
    </div>
  );
}

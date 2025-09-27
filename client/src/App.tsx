import { useEffect } from "react";
import { useAudio } from "./lib/stores/useAudio";
import { Game } from "./components/Game";
import "@fontsource/inter";

function App() {
  const { setBackgroundMusic, setHitSound, setSuccessSound, initJumpSoundManager, closeJumpSoundManager } = useAudio();

  // Initialize audio
  useEffect(() => {
    const bgMusic = new Audio("/sounds/background.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    setBackgroundMusic(bgMusic);

    const hitAudio = new Audio("/sounds/hit.mp3");
    hitAudio.volume = 0.5;
    setHitSound(hitAudio);

    const successAudio = new Audio("/sounds/success.mp3");
    successAudio.volume = 0.7;
    setSuccessSound(successAudio);

    // Initialize jump sound manager
    initJumpSoundManager();

    // Cleanup function
    return () => {
      closeJumpSoundManager();
    };
  }, [setBackgroundMusic, setHitSound, setSuccessSound, initJumpSoundManager, closeJumpSoundManager]);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      background: 'linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%)'
    }}>
      <Game />
    </div>
  );
}

export default App;

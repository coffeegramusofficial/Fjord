import { useEffect } from 'react';
import { useCardGame } from './lib/stores/useCardGame';
import { useAudio } from './lib/stores/useAudio';
import { useDeckBuilder } from './lib/stores/useDeckBuilder';
import { Intro } from './components/Intro';
import { Menu } from './components/Menu';
import { GameUI } from './components/GameUI';
import { DeckBuilder } from './components/DeckBuilder';
import { Lootbox } from './components/Lootbox';
import { Settings } from './components/Settings';
import '@fontsource/inter';

function App() {
  const { phase, completeIntro } = useCardGame();
  const { 
    setBackgroundMusic, 
    setHitSound, 
    setSuccessSound, 
    setLootboxSound,
    setCardPlaySound,
    setRouletteSpinSound,
    setVictorySound,
    setDefeatSound,
    setAttackSound
  } = useAudio();
  const { initializeCollection } = useDeckBuilder();

  useEffect(() => {
    initializeCollection();

    const bgMusic = new Audio('/sounds/background.mp3');
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    setBackgroundMusic(bgMusic);
    
    // Start playing background music
    bgMusic.play().catch(error => {
      console.log("Background music autoplay prevented:", error);
    });

    const hit = new Audio('/sounds/hit.mp3');
    setHitSound(hit);

    const success = new Audio('/sounds/success.mp3');
    setSuccessSound(success);

    const lootbox = new Audio('/sounds/success.mp3');
    setLootboxSound(lootbox);

    const cardPlay = new Audio('/sounds/card-play.mp3');
    setCardPlaySound(cardPlay);

    const rouletteSpin = new Audio('/sounds/roulette-spin.mp3');
    setRouletteSpinSound(rouletteSpin);

    const victory = new Audio('/sounds/victory.mp3');
    setVictorySound(victory);

    const defeat = new Audio('/sounds/defeat.mp3');
    setDefeatSound(defeat);

    const attack = new Audio('/sounds/attack.mp3');
    setAttackSound(attack);
  }, [
    setBackgroundMusic, 
    setHitSound, 
    setSuccessSound, 
    setLootboxSound, 
    setCardPlaySound,
    setRouletteSpinSound,
    setVictorySound,
    setDefeatSound,
    setAttackSound,
    initializeCollection
  ]);

  return (
    <div className="w-full h-full">
      {phase === 'intro' && <Intro onComplete={completeIntro} />}
      {phase === 'menu' && <Menu />}
      {phase === 'deck_builder' && <DeckBuilder />}
      {phase === 'lootbox' && <Lootbox />}
      {phase === 'settings' && <Settings />}
      {(phase === 'playing' || phase === 'victory' || phase === 'defeat') && <GameUI />}
    </div>
  );
}

export default App;

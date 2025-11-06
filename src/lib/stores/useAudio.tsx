import { create } from "zustand";

interface AudioState {
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  lootboxSound: HTMLAudioElement | null;
  cardPlaySound: HTMLAudioElement | null;
  rouletteSpinSound: HTMLAudioElement | null;
  victorySound: HTMLAudioElement | null;
  defeatSound: HTMLAudioElement | null;
  attackSound: HTMLAudioElement | null;
  isMuted: boolean;
  
  // Setter functions
  setBackgroundMusic: (music: HTMLAudioElement) => void;
  setHitSound: (sound: HTMLAudioElement) => void;
  setSuccessSound: (sound: HTMLAudioElement) => void;
  setLootboxSound: (sound: HTMLAudioElement) => void;
  setCardPlaySound: (sound: HTMLAudioElement) => void;
  setRouletteSpinSound: (sound: HTMLAudioElement) => void;
  setVictorySound: (sound: HTMLAudioElement) => void;
  setDefeatSound: (sound: HTMLAudioElement) => void;
  setAttackSound: (sound: HTMLAudioElement) => void;
  
  // Control functions
  toggleMute: () => void;
  playHit: () => void;
  playSuccess: () => void;
  playLootbox: () => void;
  playCardPlay: () => void;
  playRouletteSpin: () => void;
  playVictory: () => void;
  playDefeat: () => void;
  playAttack: () => void;
}

export const useAudio = create<AudioState>((set, get) => ({
  backgroundMusic: null,
  hitSound: null,
  successSound: null,
  lootboxSound: null,
  cardPlaySound: null,
  rouletteSpinSound: null,
  victorySound: null,
  defeatSound: null,
  attackSound: null,
  isMuted: false, // Start unmuted to play background music
  
  setBackgroundMusic: (music) => set({ backgroundMusic: music }),
  setHitSound: (sound) => set({ hitSound: sound }),
  setSuccessSound: (sound) => set({ successSound: sound }),
  setLootboxSound: (sound) => set({ lootboxSound: sound }),
  setCardPlaySound: (sound) => set({ cardPlaySound: sound }),
  setRouletteSpinSound: (sound) => set({ rouletteSpinSound: sound }),
  setVictorySound: (sound) => set({ victorySound: sound }),
  setDefeatSound: (sound) => set({ defeatSound: sound }),
  setAttackSound: (sound) => set({ attackSound: sound }),
  
  toggleMute: () => {
    const { isMuted, backgroundMusic } = get();
    const newMutedState = !isMuted;
    
    // Update the muted state
    set({ isMuted: newMutedState });
    
    // Control background music based on mute state
    if (backgroundMusic) {
      if (newMutedState) {
        backgroundMusic.pause();
      } else {
        backgroundMusic.play().catch(error => {
          console.log("Background music play prevented:", error);
        });
      }
    }
    
    // Log the change
    console.log(`Sound ${newMutedState ? 'muted' : 'unmuted'}`);
  },
  
  playHit: () => {
    const { hitSound, isMuted } = get();
    if (hitSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Hit sound skipped (muted)");
        return;
      }
      
      // Clone the sound to allow overlapping playback
      const soundClone = hitSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.3;
      soundClone.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    }
  },
  
  playSuccess: () => {
    const { successSound, isMuted } = get();
    if (successSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Success sound skipped (muted)");
        return;
      }
      
      successSound.currentTime = 0;
      successSound.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    }
  },
  
  playLootbox: () => {
    const { lootboxSound, isMuted } = get();
    if (lootboxSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Lootbox sound skipped (muted)");
        return;
      }
      
      lootboxSound.currentTime = 0;
      lootboxSound.volume = 0.5;
      lootboxSound.play().catch(error => {
        console.log("Lootbox sound play prevented:", error);
      });
    }
  },
  
  playCardPlay: () => {
    const { cardPlaySound, isMuted } = get();
    if (cardPlaySound && !isMuted) {
      const soundClone = cardPlaySound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.4;
      soundClone.play().catch(error => {
        console.log("Card play sound prevented:", error);
      });
    }
  },
  
  playRouletteSpin: () => {
    const { rouletteSpinSound, isMuted } = get();
    if (rouletteSpinSound && !isMuted) {
      rouletteSpinSound.currentTime = 0;
      rouletteSpinSound.volume = 0.5;
      rouletteSpinSound.play().catch(error => {
        console.log("Roulette spin sound prevented:", error);
      });
    }
  },
  
  playVictory: () => {
    const { victorySound, isMuted } = get();
    if (victorySound && !isMuted) {
      victorySound.currentTime = 0;
      victorySound.volume = 0.6;
      victorySound.play().catch(error => {
        console.log("Victory sound prevented:", error);
      });
    }
  },
  
  playDefeat: () => {
    const { defeatSound, isMuted } = get();
    if (defeatSound && !isMuted) {
      defeatSound.currentTime = 0;
      defeatSound.volume = 0.6;
      defeatSound.play().catch(error => {
        console.log("Defeat sound prevented:", error);
      });
    }
  },
  
  playAttack: () => {
    const { attackSound, isMuted } = get();
    if (attackSound && !isMuted) {
      const soundClone = attackSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.35;
      soundClone.play().catch(error => {
        console.log("Attack sound prevented:", error);
      });
    }
  }
}));

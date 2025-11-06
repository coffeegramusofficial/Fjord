import { useState } from 'react';
import { useCardGame } from '@/lib/stores/useCardGame';
import { useDeckBuilder } from '@/lib/stores/useDeckBuilder';
import { useAudio } from '@/lib/stores/useAudio';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, ArrowLeft } from 'lucide-react';

export function Menu() {
  const { startGame, openDeckBuilder, openLootbox, openSettings } = useCardGame();
  const { getActiveDeck } = useDeckBuilder();
  const { backgroundMusic, isMuted } = useAudio();
  const isMobile = useIsMobile();
  const [showGameModeMenu, setShowGameModeMenu] = useState(false);

  const handleStartGame = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    startGame(getActiveDeck());
  };

  const handleOpenDeckBuilder = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    openDeckBuilder();
  };

  const handleOpenLootbox = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    openLootbox();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ background: 'radial-gradient(ellipse at center, #0f0a0d 0%, #000000 100%)' }}>
      <img 
        src="/rune-circle.png" 
        alt="" 
        className="absolute top-8 left-8 opacity-10 pointer-events-none"
        style={{ width: '120px', height: '120px', filter: 'brightness(0.7)' }}
      />
      <img 
        src="/norse-wolf.png" 
        alt="" 
        className="absolute bottom-8 right-8 opacity-10 pointer-events-none"
        style={{ width: '100px', height: '100px', filter: 'brightness(0.7)' }}
      />
      <img 
        src="/slavic-border.png" 
        alt="" 
        className="absolute top-0 left-0 right-0 opacity-5 pointer-events-none"
        style={{ height: '40px', width: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }}
      />
      <img 
        src="/slavic-border.png" 
        alt="" 
        className="absolute bottom-0 left-0 right-0 opacity-5 pointer-events-none rotate-180"
        style={{ height: '40px', width: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }}
      />
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={openSettings}
        className="fixed top-4 right-4 p-3 rounded-full bg-black/60 backdrop-blur-sm border border-gray-700/50 shadow-lg hover:bg-black/80 transition-colors z-50"
        aria-label="Настройки"
      >
        <Settings className="w-6 h-6 text-gray-400" />
      </motion.button>

      <div className="fixed bottom-4 left-4 text-gray-600 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
        Студия Марка Минченко
      </div>

      <div className="fixed bottom-4 right-4 text-gray-600 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
        v1.30 Alpha
      </div>

      <AnimatePresence mode="wait">
        {!showGameModeMenu ? (
          <motion.div
            key="main-menu"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="text-center"
          >
            <motion.h1
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: [1, 1.02, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`${isMobile ? 'text-4xl' : 'text-7xl'} mb-12`}
              style={{ 
                fontFamily: 'var(--font-title)',
                background: 'linear-gradient(135deg, #3d3436 0%, #5a4a4d 50%, #6b5b5e 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 30px rgba(60, 50, 53, 0.5))',
                fontWeight: 900,
                letterSpacing: isMobile ? '3px' : '6px'
              }}
            >
              FJØRD
            </motion.h1>

            <div className={`flex ${isMobile ? 'flex-col' : 'flex-col'} gap-4 max-w-sm mx-auto`}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowGameModeMenu(true)}
                className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} btn-stone font-bold text-gray-200 rounded min-h-[60px]`}
                style={{ 
                  fontFamily: 'var(--font-menu)',
                  letterSpacing: '2px'
                }}
              >
                НАЧАТЬ
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenDeckBuilder}
                className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} btn-stone font-bold text-gray-200 rounded min-h-[60px]`}
                style={{ 
                  fontFamily: 'var(--font-menu)',
                  letterSpacing: '2px'
                }}
              >
                КОНСТРУКТОР КОЛОДЫ
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenLootbox}
                className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} btn-stone font-bold text-gray-200 rounded min-h-[60px]`}
                style={{ 
                  fontFamily: 'var(--font-menu)',
                  letterSpacing: '2px'
                }}
              >
                НАБОРЫ КАРТ
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="game-mode-menu"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="text-center"
          >
            <motion.h1
              className={`${isMobile ? 'text-3xl' : 'text-5xl'} mb-12 text-gray-400`}
              style={{ 
                fontFamily: 'var(--font-title)',
                fontWeight: 700,
                letterSpacing: isMobile ? '2px' : '4px'
              }}
            >
              РЕЖИМ ИГРЫ
            </motion.h1>

            <div className={`flex ${isMobile ? 'flex-col' : 'flex-col'} gap-4 max-w-sm mx-auto`}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStartGame}
                className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} btn-stone font-bold text-gray-200 rounded min-h-[60px]`}
                style={{ 
                  fontFamily: 'var(--font-menu)',
                  letterSpacing: '2px'
                }}
              >
                БЫСТРАЯ ИГРА
              </motion.button>

              <motion.button
                disabled
                className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} btn-stone btn-stone-disabled font-bold text-gray-600 rounded min-h-[60px]`}
                style={{ 
                  fontFamily: 'var(--font-menu)',
                  letterSpacing: '2px'
                }}
              >
                КАМПАНИЯ
              </motion.button>

              <motion.button
                disabled
                className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} btn-stone btn-stone-disabled font-bold text-gray-600 rounded min-h-[60px]`}
                style={{ 
                  fontFamily: 'var(--font-menu)',
                  letterSpacing: '2px'
                }}
              >
                СЕТЕВАЯ
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowGameModeMenu(false)}
                className={`${isMobile ? 'px-8 py-4 text-lg' : 'px-12 py-5 text-xl'} btn-stone font-bold text-gray-200 rounded min-h-[60px] flex items-center justify-center gap-3`}
                style={{ 
                  fontFamily: 'var(--font-menu)',
                  letterSpacing: '2px'
                }}
              >
                <ArrowLeft className="w-5 h-5" />
                НАЗАД
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

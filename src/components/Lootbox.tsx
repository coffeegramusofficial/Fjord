import { useState, useRef, useCallback } from 'react';
import { useCardGame } from '@/lib/stores/useCardGame';
import { useDeckBuilder } from '@/lib/stores/useDeckBuilder';
import { useAudio } from '@/lib/stores/useAudio';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { ALL_CARDS } from '@shared/cardDatabase';
import { GameCard } from '@shared/cardGame';
import { Card } from './Card';
import { CharacterIcon } from './CharacterIcon';
import { RuneBorder } from './NordicPattern';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins } from 'lucide-react';

export function Lootbox() {
  const { backToMenu } = useCardGame();
  const { lootboxCount, previewLootboxReward, claimLootboxReward, coins } = useDeckBuilder();
  const { playLootbox, playRouletteSpin } = useAudio();
  const isMobile = useIsMobile();
  const [isOpening, setIsOpening] = useState(false);
  const [wonCard, setWonCard] = useState<GameCard | null>(null);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [rouletteCards, setRouletteCards] = useState<GameCard[]>([]);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [pendingReward, setPendingReward] = useState<{ card: GameCard; isDuplicate: boolean } | null>(null);
  const rouletteContainerRef = useRef<HTMLDivElement>(null);
  const wonCardRef = useRef<HTMLDivElement>(null);

  const openLootbox = () => {
    if (lootboxCount === 0 || isOpening) return;

    const result = previewLootboxReward();
    if (!result) {
      return;
    }

    setPendingReward(result);
    setIsOpening(true);
    playLootbox();
    
    setTimeout(() => {
      playRouletteSpin();
    }, 200);

    const wonCardItem = result.card;
    const cards: GameCard[] = [];
    for (let i = 0; i < 50; i++) {
      if (i === 35) {
        cards.push(wonCardItem);
      } else {
        const randomIndex = Math.floor(Math.random() * ALL_CARDS.length);
        const randomCard = ALL_CARDS[randomIndex];
        if (randomCard.id === wonCardItem.id) {
          const alternativeIndex = (randomIndex + 1) % ALL_CARDS.length;
          cards.push(ALL_CARDS[alternativeIndex]);
        } else {
          cards.push(randomCard);
        }
      }
    }

    setRouletteCards(cards);
    setScrollPosition(0);

    setTimeout(() => {
      if (wonCardRef.current && rouletteContainerRef.current) {
        const wonCardRect = wonCardRef.current.getBoundingClientRect();
        const containerRect = rouletteContainerRef.current.getBoundingClientRect();
        const wonCardCenter = wonCardRect.left + wonCardRect.width / 2;
        const containerCenter = containerRect.left + containerRect.width / 2;
        const offset = wonCardCenter - containerCenter;
        setScrollPosition(-offset);
      }
    }, 100);

    setTimeout(() => {
      claimLootboxReward(wonCardItem, result.isDuplicate);
      setWonCard(wonCardItem);
      setIsDuplicate(result.isDuplicate);
      setIsOpening(false);
      setPendingReward(null);
    }, 5000);
  };

  const closeWonCard = () => {
    setWonCard(null);
    setIsDuplicate(false);
    setRouletteCards([]);
    setScrollPosition(0);
    setPendingReward(null);
  };

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'radial-gradient(ellipse at center, #0f0a0d 0%, #000000 100%)' }}>
      <div className={`${isMobile ? 'p-3' : 'p-6'} bg-black/80 backdrop-blur-sm shadow-lg border-b border-gray-800/30`}>
        <div className={`flex ${isMobile ? 'flex-col gap-3' : 'justify-between items-center'}`}>
          <div>
            <h1 className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold text-gray-400`} style={{ fontFamily: 'var(--font-title)', letterSpacing: isMobile ? '2px' : '4px' }}>
              НАБОР КАРТ NORDIC
            </h1>
            <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-gray-600 mt-1`} style={{ fontFamily: 'var(--font-body)' }}>
              Открывайте наборы для получения новых карт
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <div className="text-center bg-gray-900/50 border border-amber-700/50 rounded px-4 py-2">
              <div className="text-xs text-amber-500 flex items-center justify-center gap-1">
                <Coins className="w-3 h-3" />
                МОНЕТЫ
              </div>
              <div className="text-2xl font-bold text-amber-400">{coins}</div>
            </div>

            <div className="text-center bg-gray-900/50 border border-gray-700/50 rounded px-4 py-2">
              <div className="text-xs text-gray-500">НАБОРЫ</div>
              <div className="text-3xl font-bold text-gray-300">{lootboxCount}</div>
            </div>

            <button
              onClick={backToMenu}
              className={`${isMobile ? 'px-4 py-2 text-sm' : 'px-6 py-3'} btn-stone text-gray-300 rounded font-bold min-h-[44px]`}
              style={{ fontFamily: 'var(--font-menu)' }}
            >
              ← НАЗАД
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {!isOpening && rouletteCards.length === 0 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="mb-8">
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-gray-800 to-black border-4 border-gray-600 rounded-lg shadow-2xl flex items-center justify-center"
              >
                <div className="text-4xl">📦</div>
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-400 mb-2" style={{ fontFamily: 'var(--font-title)' }}>
                NORDIC
              </h2>
              <p className="text-gray-600" style={{ fontFamily: 'var(--font-body)' }}>
                Скандинавская мифология
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openLootbox}
              disabled={lootboxCount === 0}
              className={`px-12 py-4 text-xl font-bold rounded min-h-[60px] ${
                lootboxCount > 0
                  ? 'btn-stone text-gray-200'
                  : 'btn-stone btn-stone-disabled text-gray-600'
              }`}
              style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
            >
              ОТКРЫТЬ НАБОР
            </motion.button>
          </motion.div>
        )}

        {isOpening && rouletteCards.length > 0 && (
          <div ref={rouletteContainerRef} className="relative w-full max-w-4xl h-64 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 w-1 h-full bg-gray-500 z-10 transform -translate-x-1/2 -translate-y-1/2 shadow-lg"></div>
            
            <motion.div
              className="flex gap-2 absolute"
              style={{ left: '50%' }}
              animate={{ x: scrollPosition }}
              transition={{ duration: 4.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {rouletteCards.map((card, index) => (
                <div 
                  key={index} 
                  ref={index === 35 ? wonCardRef : null}
                  className={`flex-shrink-0 ${isMobile ? 'w-32' : 'w-28'}`}
                >
                  <Card card={card} />
                </div>
              ))}
            </motion.div>
          </div>
        )}

        <AnimatePresence>
          {wonCard && !isOpening && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            >
              <div className="bg-gradient-to-b from-gray-900 via-gray-950 to-black border-4 rounded-lg shadow-2xl max-w-2xl w-full relative overflow-hidden"
                style={{ 
                  borderColor: wonCard.type === 'unit' ? 'rgba(139, 115, 85, 0.8)' : 'rgba(180, 130, 70, 0.8)',
                  boxShadow: '0 0 40px rgba(0, 0, 0, 0.8), inset 0 0 60px rgba(0, 0, 0, 0.4)'
                }}
              >
                <RuneBorder />
                
                <div className="relative z-10 p-8">
                  {isDuplicate ? (
                    <h2 className="text-4xl font-bold text-amber-400 mb-2 text-center" style={{ fontFamily: 'var(--font-title)', letterSpacing: '4px', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                      ДУБЛИКАТ!
                    </h2>
                  ) : (
                    <h2 className="text-5xl font-bold text-gray-300 mb-2 text-center" style={{ fontFamily: 'var(--font-title)', letterSpacing: '4px', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                      РАЗБЛОКИРОВАНО!
                    </h2>
                  )}

                  <div className="flex gap-8 items-center mt-6">
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="flex-1 flex justify-center"
                    >
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-radial from-gray-800/50 to-transparent blur-2xl"></div>
                        <div className="relative bg-gradient-to-br from-gray-800/60 to-gray-900/80 rounded-2xl p-8 border-2 border-gray-700/50"
                          style={{ boxShadow: 'inset 0 0 30px rgba(0,0,0,0.5)' }}
                        >
                          {wonCard.type === 'unit' && <CharacterIcon cardName={wonCard.name} size={200} />}
                          {wonCard.type === 'bonus' && (
                            <div className="w-[200px] h-[200px] flex items-center justify-center">
                              <div className="text-8xl opacity-60">✨</div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="flex-1"
                    >
                      <Card card={wonCard} />
                    </motion.div>
                  </div>

                  {isDuplicate && (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-xl text-gray-400 mt-6 text-center" 
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Карта продана за <span className="text-amber-400 font-bold text-2xl">+20 монет</span>
                    </motion.p>
                  )}

                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    onClick={closeWonCard}
                    className="w-full px-6 py-4 btn-stone text-gray-200 rounded font-bold mt-8 text-lg"
                    style={{ fontFamily: 'var(--font-menu)', letterSpacing: '3px' }}
                  >
                    ПРОДОЛЖИТЬ
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { useState, useMemo } from 'react';
import { useDeckBuilder } from '@/lib/stores/useDeckBuilder';
import { useCardGame } from '@/lib/stores/useCardGame';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { ALL_CARDS, UNIT_CARDS, BONUS_CARDS } from '@shared/cardDatabase';
import { GameCard } from '@shared/cardGame';
import { Card } from './Card';
import { Lock } from 'lucide-react';
import { RunicStar, NordicSword, MagicRune, RunicClose, HandPointing } from './ThemedIcons';

export function DeckBuilder() {
  const { currentDeck, addCardToDeck, removeCardFromDeck, saveDeck, resetDeck, isCardUnlocked } = useDeckBuilder();
  const { startGame, backToMenu } = useCardGame();
  const isMobile = useIsMobile();
  const [deckName, setDeckName] = useState('Моя Колода');
  const [filter, setFilter] = useState<'all' | 'units' | 'bonus'>('all');

  const unitCount = currentDeck.filter(c => c.type === 'unit').length;
  const bonusCount = currentDeck.filter(c => c.type === 'bonus').length;
  const isComplete = currentDeck.length === 16;

  const filteredCards = useMemo(() => {
    if (filter === 'units') return UNIT_CARDS;
    if (filter === 'bonus') return BONUS_CARDS;
    return ALL_CARDS;
  }, [filter]);

  const handleCardClick = (card: GameCard) => {
    if (!isCardUnlocked(card.id)) return;
    
    const inDeck = currentDeck.filter(c => c.id === card.id).length;
    if (inDeck === 0) {
      addCardToDeck(card);
    } else if (inDeck === 1) {
      addCardToDeck(card);
    } else {
      removeCardFromDeck(card);
    }
  };

  const handleSaveAndPlay = () => {
    if (isComplete) {
      saveDeck(deckName);
      startGame(currentDeck);
    }
  };

  const getCardCount = (cardId: string) => {
    return currentDeck.filter(c => c.id === cardId).length;
  };

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'radial-gradient(ellipse at center, #1a0f0f 0%, #000000 100%)' }}>
      {/* Header */}
      <div className={`${isMobile ? 'p-3' : 'p-4'} bg-gradient-to-b from-black/90 to-black/70 backdrop-blur-md shadow-2xl border-b border-amber-900/30`}>
        <div className={`flex ${isMobile ? 'flex-col gap-3' : 'justify-between items-center'}`}>
          <div className={`${isMobile ? 'flex justify-between items-center' : ''}`}>
            <div>
              <h1 className={`${isMobile ? 'text-lg' : 'text-3xl'} font-bold text-amber-400`} style={{ fontFamily: 'var(--font-title)', letterSpacing: isMobile ? '1px' : '3px' }}>КОНСТРУКТОР КОЛОДЫ</h1>
              {!isMobile && <p className="text-sm text-amber-700/80" style={{ fontFamily: 'var(--font-body)' }}>Создайте колоду из 16 карт</p>}
            </div>
            {isMobile && (
              <div className="text-center bg-black/60 rounded-lg px-4 py-2 border border-amber-900/50">
                <div className="text-xs text-gray-400">Карт</div>
                <div className={`text-2xl font-bold ${currentDeck.length === 16 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {currentDeck.length}/16
                </div>
              </div>
            )}
          </div>

          <div className={`flex ${isMobile ? 'gap-2 w-full' : 'gap-4'} items-center`}>
            {!isMobile && (
              <div className="text-center bg-black/60 rounded-lg px-4 py-2 border border-amber-900/50">
                <div className="text-xs text-gray-400">Карт</div>
                <div className={`text-2xl font-bold ${currentDeck.length === 16 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {currentDeck.length}/16
                </div>
              </div>
            )}
            <button
              onClick={backToMenu}
              className={`${isMobile ? 'flex-1 px-3 py-2.5 text-sm' : 'px-4 py-2'} min-h-[44px] btn-stone text-amber-200 rounded-lg font-bold shadow-lg hover:shadow-amber-900/50 transition-all`}
              style={{ fontFamily: 'var(--font-menu)' }}
            >
              ← НАЗАД
            </button>
            <button
              onClick={() => resetDeck()}
              className={`${isMobile ? 'flex-1 px-3 py-2.5 text-sm' : 'px-4 py-2'} min-h-[44px] btn-stone-red text-white rounded-lg font-bold shadow-lg hover:shadow-red-900/50 transition-all`}
            >
              Очистить
            </button>
            <button
              onClick={handleSaveAndPlay}
              disabled={!isComplete}
              className={`${isMobile ? 'flex-1 px-4 py-2.5 text-sm' : 'px-6 py-3'} min-h-[44px] rounded-lg font-bold text-amber-100 shadow-lg transition-all ${
                isComplete
                  ? 'btn-stone-amber cursor-pointer hover:shadow-emerald-600/50'
                  : 'btn-stone btn-stone-disabled cursor-not-allowed opacity-50'
              }`}
              style={{ fontFamily: 'var(--font-menu)', letterSpacing: isMobile ? '1px' : '2px' }}
            >
              {isMobile ? '▶ ИГРАТЬ' : '▶ СОХРАНИТЬ И ИГРАТЬ'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className={`${isMobile ? 'px-3 py-2' : 'px-4 py-3'} bg-gradient-to-b from-gray-900/70 to-gray-900/50 backdrop-blur-sm border-b border-amber-900/20`}>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          <button
            onClick={() => setFilter('all')}
            className={`${isMobile ? 'px-4 py-2.5 text-xs' : 'px-5 py-2.5'} rounded-lg font-bold border-2 min-h-[44px] whitespace-nowrap transition-all shadow-md flex items-center gap-2 ${
              filter === 'all' 
                ? 'bg-gradient-to-br from-amber-700/80 to-amber-800/80 border-amber-600/60 text-amber-100 shadow-amber-900/40' 
                : 'bg-gray-800/80 border-gray-700/50 text-gray-300 hover:bg-gray-700/80'
            }`}
          >
            <RunicStar size={isMobile ? 14 : 16} />
            {isMobile ? 'ВСЕ' : 'ВСЕ КАРТЫ'}
          </button>
          <button
            onClick={() => setFilter('units')}
            className={`${isMobile ? 'px-4 py-2.5 text-xs' : 'px-5 py-2.5'} rounded-lg font-bold border-2 min-h-[44px] whitespace-nowrap transition-all shadow-md flex items-center gap-2 ${
              filter === 'units' 
                ? 'bg-gradient-to-br from-stone-700/80 to-stone-800/80 border-stone-600/60 text-stone-100 shadow-stone-900/40' 
                : 'bg-gray-800/80 border-gray-700/50 text-gray-300 hover:bg-gray-700/80'
            }`}
          >
            <NordicSword size={isMobile ? 14 : 16} />
            {isMobile ? 'ЮНИТЫ' : 'ТОЛЬКО ЮНИТЫ'}
          </button>
          <button
            onClick={() => setFilter('bonus')}
            className={`${isMobile ? 'px-4 py-2.5 text-xs' : 'px-5 py-2.5'} rounded-lg font-bold border-2 min-h-[44px] whitespace-nowrap transition-all shadow-md flex items-center gap-2 ${
              filter === 'bonus' 
                ? 'bg-gradient-to-br from-slate-700/80 to-slate-800/80 border-slate-600/60 text-slate-100 shadow-slate-900/40' 
                : 'bg-gray-800/80 border-gray-700/50 text-gray-300 hover:bg-gray-700/80'
            }`}
          >
            <MagicRune size={isMobile ? 14 : 16} />
            {isMobile ? 'БОНУСЫ' : 'ТОЛЬКО БОНУСЫ'}
          </button>
        </div>
      </div>

      {/* Current Deck */}
      <div className={`${isMobile ? 'px-3 py-3' : 'px-4 py-4'} bg-gradient-to-b from-amber-900/15 to-transparent border-b border-amber-900/25`}>
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm font-bold text-amber-400/90" style={{ fontFamily: 'var(--font-menu)' }}>
            ТЕКУЩАЯ КОЛОДА
          </div>
          <div className="text-xs text-amber-600/80">
            {unitCount} юнитов • {bonusCount} бонусов
          </div>
        </div>
        <div className="relative">
          {currentDeck.length > 0 ? (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
              {currentDeck.map((card, idx) => (
                <div 
                  key={`deck-${card.id}-${idx}`} 
                  className="relative flex-shrink-0 cursor-pointer transform transition-transform active:scale-95" 
                  onClick={() => removeCardFromDeck(card)}
                >
                  <Card card={card} />
                  <div className="absolute -top-1 -right-1 bg-red-700 border-2 border-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow-lg">
                    <RunicClose size={14} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-amber-900/10 border-2 border-dashed border-amber-900/25 rounded-lg p-6 text-center">
              <div className="text-amber-700/50 text-sm font-medium flex items-center justify-center gap-2">
                <HandPointing size={20} />
                Нажмите на карты ниже, чтобы добавить их в колоду
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Collection */}
      <div className={`flex-1 overflow-y-auto ${isMobile ? 'px-2 py-3' : 'px-4 py-4'} overscroll-contain`} style={{ WebkitOverflowScrolling: 'touch' }}>
        <div className={`grid ${isMobile ? 'grid-cols-3 gap-2' : 'grid-cols-6 gap-3'} pb-20`}>
          {filteredCards.map((card) => {
            const count = getCardCount(card.id);
            const maxCopies = 2;
            const canAdd = count < maxCopies;

            const locked = !isCardUnlocked(card.id);
            
            return (
              <div key={card.id} className="relative">
                <Card 
                  card={card} 
                  onClick={() => handleCardClick(card)}
                  disabled={locked || (!canAdd && count === 0)}
                />
                {locked && (
                  <div className="absolute inset-0 bg-black/80 rounded-lg flex flex-col items-center justify-center gap-1 pointer-events-none">
                    <Lock className="w-8 h-8 text-amber-600" />
                    <div className="text-xs font-bold text-amber-200" style={{ fontFamily: 'var(--font-menu)' }}>LOCKED</div>
                  </div>
                )}
                {!locked && count > 0 && (
                  <div className="absolute top-0 right-0 bg-emerald-600 border-2 border-emerald-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold shadow-lg z-30">
                    {count}
                  </div>
                )}
                {!locked && count >= maxCopies && (
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <div className="bg-amber-600 border border-amber-500 text-white px-2 py-1 rounded text-xs font-bold shadow-lg">
                      MAX
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

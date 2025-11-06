import { GameCard, UnitCard, BonusCard } from '@shared/cardGame';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Info, Sword, Shield, Heart, Building2, Sparkles } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { CharacterIcon } from './CharacterIcon';
import { NordicPattern } from './NordicPattern';

interface CardProps {
  card: GameCard;
  onClick?: () => void;
  isSelected?: boolean;
  disabled?: boolean;
}

export function Card({ card, onClick, isSelected, disabled }: CardProps) {
  const [showInfo, setShowInfo] = useState(false);
  const isMobile = useIsMobile();
  const isUnit = card.type === 'unit';
  const unitCard = isUnit ? (card as UnitCard) : null;
  const bonusCard = !isUnit ? (card as BonusCard) : null;
  
  const cardWidth = isMobile ? 130 : 110;
  const cardHeight = isMobile ? 180 : 150;

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return '#4A7BA7';
      case 'rare': return '#7B5BA3';
      case 'epic': return '#C75B9B';
      case 'covert': return '#B04A4A';
      case 'legendary': return '#D4AF37';
      default: return '#3A3A3A';
    }
  };

  const getRarityLabel = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'обычная';
      case 'rare': return 'редкая';
      case 'epic': return 'эпическая';
      case 'covert': return 'секретная';
      case 'legendary': return 'легендарная';
      default: return rarity;
    }
  };

  const getBonusTypeLabel = (bonusType: string) => {
    switch (bonusType) {
      case 'attack': return 'атака';
      case 'defense': return 'защита';
      case 'health': return 'здоровье';
      case 'building_damage': return 'урон башням';
      case 'tower_health': return 'здоровье башни';
      default: return bonusType.replace('_', ' ');
    }
  };

  const iconSize = isMobile ? 64 : 56;

  return (
    <>
      <motion.div
        whileHover={!disabled ? { scale: 1.05, y: -5 } : {}}
        whileTap={!disabled ? { scale: 0.95 } : {}}
        onClick={!disabled ? onClick : undefined}
        className={`
          relative cursor-pointer select-none
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${isSelected ? 'ring-4 ring-amber-500' : ''}
        `}
        style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
      >
        <div 
          className="w-full h-full rounded-lg shadow-lg overflow-hidden border-3 transition-all relative"
          style={{ 
            borderColor: getRarityColor(card.rarity),
            background: `linear-gradient(135deg, ${getRarityColor(card.rarity)}dd 0%, ${getRarityColor(card.rarity)}99 50%, #1a1512 100%)`,
            boxShadow: '0 4px 6px rgba(0,0,0,0.5), inset 0 0 10px rgba(0,0,0,0.2)'
          }}
        >
          <div className="absolute top-1 left-1 opacity-20">
            <NordicPattern type="knotwork" size={16} opacity={0.4} />
          </div>
          <div className="absolute top-1 right-1 opacity-20">
            <NordicPattern type="knotwork" size={16} opacity={0.4} />
          </div>
          <div className="absolute bottom-1 left-1 opacity-20 rotate-180">
            <NordicPattern type="knotwork" size={16} opacity={0.4} />
          </div>
          <div className="absolute bottom-1 right-1 opacity-20 rotate-180">
            <NordicPattern type="knotwork" size={16} opacity={0.4} />
          </div>
          <div className={`${isMobile ? 'p-2' : 'p-1.5'} h-full flex flex-col`}>
            <div className="bg-gray-900/80 backdrop-blur-sm rounded px-1.5 py-0.5 mb-1.5 border border-gray-700" style={{ marginRight: isMobile ? '30px' : '24px' }}>
              <div className={`${isMobile ? 'text-xs' : 'text-[10px]'} font-bold text-gray-100 truncate text-center`}>{card.name}</div>
            </div>

            <div className="flex-1 flex items-center justify-center mb-1.5 relative">
              <div 
                className={`${isMobile ? 'w-16 h-16 text-4xl' : 'w-14 h-14 text-3xl'} rounded-xl flex items-center justify-center transition-all`}
                style={{ 
                  backgroundColor: 'rgba(0,0,0,0.25)',
                  border: '2px solid rgba(255,255,255,0.2)'
                }}
              >
                {isUnit ? <CharacterIcon cardName={card.name} size={iconSize} /> : <Sparkles className={`${isMobile ? 'w-10 h-10' : 'w-8 h-8'} text-amber-300`} />}
              </div>
            </div>

            {isUnit && unitCard && (
              <div className={`flex justify-between items-center ${isMobile ? 'gap-1.5' : 'gap-1'} px-1`}>
                <div className="flex items-center gap-0.5">
                  <Sword className={`${isMobile ? 'w-3.5 h-3.5' : 'w-3 h-3'} text-red-400`} />
                  <span className={`${isMobile ? 'text-sm' : 'text-xs'} font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]`}>{unitCard.attack}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <Shield className={`${isMobile ? 'w-3.5 h-3.5' : 'w-3 h-3'} text-blue-400`} />
                  <span className={`${isMobile ? 'text-sm' : 'text-xs'} font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]`}>{unitCard.defense}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <Heart className={`${isMobile ? 'w-3.5 h-3.5' : 'w-3 h-3'} text-green-400`} />
                  <span className={`${isMobile ? 'text-sm' : 'text-xs'} font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]`}>{unitCard.health}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <Building2 className={`${isMobile ? 'w-3.5 h-3.5' : 'w-3 h-3'} text-amber-400`} />
                  <span className={`${isMobile ? 'text-sm' : 'text-xs'} font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]`}>{unitCard.buildingDamage}</span>
                </div>
              </div>
            )}

            {!isUnit && bonusCard && (
              <div className="bg-gradient-to-br from-amber-900 to-amber-950 rounded-lg px-2 py-1.5 text-center shadow-lg border border-amber-700/50">
                <div className="text-base font-bold text-amber-100">+{bonusCard.bonusAmount}</div>
                <div className="text-[9px] text-amber-300 uppercase font-semibold">{getBonusTypeLabel(bonusCard.bonusType)}</div>
              </div>
            )}

            <div className={`absolute top-1 right-1 bg-gradient-to-br from-amber-900 to-amber-950 rounded-full ${isMobile ? 'w-7 h-7' : 'w-6 h-6'} flex items-center justify-center shadow-lg border-2 border-amber-700/50 z-20`}>
              <span className={`${isMobile ? 'text-sm' : 'text-xs'} font-bold text-amber-100`}>{card.supplyCost}</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowInfo(true);
              }}
              className={`absolute bottom-1.5 right-1.5 bg-gray-900/90 hover:bg-gray-800 active:bg-gray-700 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-gray-600 transition-colors z-10`}
              style={{ 
                width: isMobile ? '44px' : '20px',
                height: isMobile ? '44px' : '20px',
                minWidth: isMobile ? '44px' : '20px',
                minHeight: isMobile ? '44px' : '20px'
              }}
              aria-label="Card information"
            >
              <Info className={`${isMobile ? 'w-5 h-5' : 'w-3 h-3'} text-gray-200`} />
            </button>
          </div>
        </div>
      </motion.div>

      <Dialog open={showInfo} onOpenChange={setShowInfo}>
        <DialogContent className="bg-gray-900 border-gray-700 text-gray-100 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <span className="flex items-center justify-center">{isUnit ? <CharacterIcon cardName={card.name} size={56} /> : <Sparkles className="w-8 h-8 text-amber-300" />}</span>
              {card.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase`}
                style={{ 
                  backgroundColor: getRarityColor(card.rarity),
                  color: 'white'
                }}
              >
                {getRarityLabel(card.rarity)}
              </span>
              <span className="text-gray-400">Стоимость: <span className="text-amber-400 font-bold">{card.supplyCost}</span></span>
            </div>

            <div className="text-sm text-gray-300">
              {card.description}
            </div>

            {isUnit && unitCard && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Sword className="w-3 h-3" /> Атака</div>
                    <div className="text-2xl font-bold text-red-400">{unitCard.attack}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Shield className="w-3 h-3" /> Защита</div>
                    <div className="text-2xl font-bold text-blue-400">{unitCard.defense}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Heart className="w-3 h-3" /> Здоровье</div>
                    <div className="text-2xl font-bold text-green-400">{unitCard.health}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Building2 className="w-3 h-3" /> Урон башням</div>
                    <div className="text-2xl font-bold text-amber-400">{unitCard.buildingDamage}</div>
                  </div>
                </div>

                {unitCard.ability && (
                  <div className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 p-3 rounded-lg border border-amber-700/50">
                    <div className="text-sm font-bold text-amber-400 mb-1">{unitCard.ability.name}</div>
                    <div className="text-xs text-gray-300">{unitCard.ability.description}</div>
                  </div>
                )}
              </div>
            )}

            {!isUnit && bonusCard && (
              <div className="space-y-3">
                <div className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 p-4 rounded-lg border border-amber-700/50">
                  <div className="text-xs text-gray-400 mb-1">Бонус</div>
                  <div className="text-3xl font-bold text-amber-400">+{bonusCard.bonusAmount}</div>
                  <div className="text-sm text-amber-300 mt-2 uppercase font-semibold">
                    {getBonusTypeLabel(bonusCard.bonusType)}
                  </div>
                </div>
                <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                  <div className="text-xs text-gray-400 mb-1">Цель</div>
                  <div className="text-lg font-bold text-gray-200 capitalize">{bonusCard.targetType === 'single' ? 'Одиночная' : 'Все'}</div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

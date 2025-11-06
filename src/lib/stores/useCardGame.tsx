import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { GameState, PlayerState, GameCard, UnitCard, PlayedUnit, Tower, BonusCard } from '@shared/cardGame';
import { getDefaultDeck, ALL_CARDS } from '@shared/cardDatabase';
import { useAudio } from './useAudio';

function shuffleDeck(deck: GameCard[]): GameCard[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function createTowers(): Tower[] {
  return [
    {
      id: 'left',
      type: 'side',
      position: 'left',
      maxHealth: 15,
      currentHealth: 15,
      isDestroyed: false
    },
    {
      id: 'center',
      type: 'main',
      position: 'center',
      maxHealth: 20,
      currentHealth: 20,
      isDestroyed: false
    },
    {
      id: 'right',
      type: 'side',
      position: 'right',
      maxHealth: 15,
      currentHealth: 15,
      isDestroyed: false
    }
  ];
}

function createInitialPlayerState(customDeck?: GameCard[]): PlayerState {
  const deckToUse = customDeck || getDefaultDeck();
  
  if (deckToUse.length === 0) {
    return {
      currentSupply: 3,
      maxSupply: 3,
      hand: [],
      deck: [],
      deckQueue: [],
      towers: createTowers()
    };
  }
  
  const shuffledQueue = shuffleDeck([...deckToUse]);
  
  const hand: GameCard[] = [];
  const deckQueue = [...shuffledQueue];
  
  for (let i = 0; i < 4 && deckQueue.length > 0; i++) {
    hand.push(deckQueue.shift()!);
  }
  
  return {
    currentSupply: 3,
    maxSupply: 3,
    hand,
    deck: deckToUse,
    deckQueue,
    towers: createTowers()
  };
}

interface CardGameState extends GameState {
  startGame: (customDeck?: GameCard[]) => void;
  openDeckBuilder: () => void;
  openLootbox: () => void;
  openSettings: () => void;
  completeIntro: () => void;
  backToMenu: () => void;
  endTurn: () => void;
  playCard: (card: GameCard) => void;
  playBonusCard: (bonus: BonusCard, target: PlayedUnit) => void;
  playBonusTowerCard: (bonus: BonusCard, target: Tower) => void;
  selectCard: (card: GameCard | null) => void;
  selectUnit: (unit: PlayedUnit | null) => void;
  attackWithUnit: (unit: PlayedUnit, target: PlayedUnit | Tower) => void;
  aiTakeTurn: () => void;
  addLog: (message: string) => void;
  togglePause: () => void;
  addChatMessage: (message: string) => void;
  toggleChat: () => void;
  resetGame: () => void;
}

export const useCardGame = create<CardGameState>()(
  subscribeWithSelector((set, get) => ({
    phase: 'intro',
    turn: 'player',
    turnNumber: 1,
    player: createInitialPlayerState(),
    ai: createInitialPlayerState(),
    battlefield: [],
    selectedCard: null,
    selectedUnit: null,
    combatLog: [],
    isPaused: false,
    chatLog: [],
    isChatOpen: false,

    startGame: (customDeck?: GameCard[]) => {
      set({
        phase: 'playing',
        turn: 'player',
        turnNumber: 1,
        player: createInitialPlayerState(customDeck),
        ai: createInitialPlayerState(ALL_CARDS),
        battlefield: [],
        selectedCard: null,
        selectedUnit: null,
        combatLog: ['Игра началась! Ваш ход.'],
        isPaused: false,
        chatLog: ['Игра: Битва начинается. Уничтожьте главную башню врага, чтобы одержать победу!'],
        isChatOpen: false
      });
    },

    openDeckBuilder: () => {
      set({ phase: 'deck_builder' });
    },

    openLootbox: () => {
      set({ phase: 'lootbox' });
    },

    openSettings: () => {
      set({ phase: 'settings' });
    },

    completeIntro: () => {
      set({ phase: 'menu' });
    },

    backToMenu: () => {
      set({ phase: 'menu', isPaused: false, isChatOpen: false });
    },

    togglePause: () => {
      set((state) => ({ isPaused: !state.isPaused }));
    },

    toggleChat: () => {
      set((state) => ({ isChatOpen: !state.isChatOpen }));
    },

    addChatMessage: (message: string) => {
      set((state) => ({
        chatLog: [...state.chatLog.slice(-19), message]
      }));
    },

    addLog: (message: string) => {
      set((state) => ({
        combatLog: [...state.combatLog.slice(-9), message]
      }));
    },

    selectCard: (card: GameCard | null) => {
      set({ selectedCard: card, selectedUnit: null });
    },

    selectUnit: (unit: PlayedUnit | null) => {
      set({ selectedUnit: unit, selectedCard: null });
    },

    playCard: (card: GameCard) => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing' || state.isPaused) return;
      if (card.type !== 'unit') return;
      
      const unitCard = card as UnitCard;
      
      if (state.player.currentSupply < card.supplyCost) {
        get().addLog('Недостаточно припасов!');
        return;
      }

      const hasRush = unitCard.ability?.effect === 'rush' || unitCard.ability?.effect === 'rush_ranged';
      
      const newUnit: PlayedUnit = {
        instanceId: `unit_${Date.now()}_${Math.random()}`,
        card: unitCard,
        currentHealth: unitCard.health,
        currentAttack: unitCard.attack,
        currentDefense: unitCard.defense,
        currentBuildingDamage: unitCard.buildingDamage,
        hasAttacked: !hasRush,
        owner: 'player'
      };

      set((state) => ({
        player: {
          ...state.player,
          currentSupply: state.player.currentSupply - card.supplyCost,
          hand: state.player.hand.filter(c => c !== card),
          deckQueue: [...state.player.deckQueue, card]
        },
        battlefield: [...state.battlefield, newUnit],
        selectedCard: null
      }));

      get().addLog(`Призван ${unitCard.name}`);
      get().addChatMessage(`Игра: Вы призвали ${unitCard.name} на поле боя.`);
      
      useAudio.getState().playCardPlay();
    },

    playBonusCard: (bonus: BonusCard, target: PlayedUnit) => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing' || state.isPaused) return;
      if (target.owner !== 'player') return;
      
      if (state.player.currentSupply < bonus.supplyCost) {
        get().addLog('Недостаточно припасов!');
        return;
      }

      const isAllTarget = bonus.targetType === 'all';
      let affectedCount = 0;

      set((state) => ({
        player: {
          ...state.player,
          currentSupply: state.player.currentSupply - bonus.supplyCost,
          hand: state.player.hand.filter(c => c !== bonus),
          deckQueue: [...state.player.deckQueue, bonus]
        },
        battlefield: state.battlefield.map(unit => {
          if (isAllTarget ? unit.owner === 'player' : unit.instanceId === target.instanceId) {
            affectedCount++;
            const updated = { ...unit };
            switch (bonus.bonusType) {
              case 'attack':
                updated.currentAttack += bonus.bonusAmount;
                break;
              case 'defense':
                updated.currentDefense += bonus.bonusAmount;
                break;
              case 'health':
                updated.currentHealth = Math.min(unit.card.health + 3, updated.currentHealth + bonus.bonusAmount);
                break;
              case 'building_damage':
                updated.currentBuildingDamage += bonus.bonusAmount;
                break;
            }
            return updated;
          }
          return unit;
        }),
        selectedCard: null
      }));

      if (isAllTarget) {
        get().addLog(`Использовано ${bonus.name} на все союзные юниты (${affectedCount})`);
        get().addChatMessage(`Игра: Вы усилили всех своих воинов с помощью ${bonus.name}.`);
      } else {
        get().addLog(`Использовано ${bonus.name} на ${target.card.name}`);
        get().addChatMessage(`Игра: Вы усилили ${target.card.name} с помощью ${bonus.name}.`);
      }
      
      useAudio.getState().playCardPlay();
    },

    playBonusTowerCard: (bonus: BonusCard, target: Tower) => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing' || state.isPaused) return;
      
      if (state.player.currentSupply < bonus.supplyCost) {
        get().addLog('Недостаточно припасов!');
        return;
      }

      if (bonus.bonusType !== 'tower_health') {
        return;
      }

      set((state) => ({
        player: {
          ...state.player,
          currentSupply: state.player.currentSupply - bonus.supplyCost,
          hand: state.player.hand.filter(c => c !== bonus),
          deckQueue: [...state.player.deckQueue, bonus],
          towers: state.player.towers.map(t => {
            if (t.id === target.id && !t.isDestroyed) {
              const newHealth = Math.min(t.maxHealth, t.currentHealth + bonus.bonusAmount);
              return {
                ...t,
                currentHealth: newHealth
              };
            }
            return t;
          })
        },
        selectedCard: null
      }));

      const towerName = target.position === 'left' ? 'левую' : target.position === 'right' ? 'правую' : 'главную';
      get().addLog(`Использовано ${bonus.name} на ${towerName} башню: +${bonus.bonusAmount} HP`);
      get().addChatMessage(`Игра: Вы укрепили ${towerName} башню с помощью ${bonus.name}.`);
      
      useAudio.getState().playCardPlay();
    },

    attackWithUnit: (attacker: PlayedUnit, target: PlayedUnit | Tower) => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing' || state.isPaused) return;
      if (attacker.owner !== 'player' || attacker.hasAttacked) return;

      const isHealer = attacker.card.ability?.effect === 'healer';

      if ('currentHealth' in target && 'card' in target) {
        const defender = target as PlayedUnit;
        
        if (isHealer && defender.owner === 'player') {
          const healAmount = attacker.currentAttack;
          
          set((state) => ({
            battlefield: state.battlefield.map(unit => {
              if (unit.instanceId === attacker.instanceId) {
                return { ...unit, hasAttacked: true };
              }
              if (unit.instanceId === defender.instanceId) {
                const newHealth = Math.min(unit.card.health, unit.currentHealth + healAmount);
                return { ...unit, currentHealth: newHealth };
              }
              return unit;
            }),
            selectedUnit: null
          }));

          get().addLog(`${attacker.card.name} исцелил ${defender.card.name}: +${healAmount} HP`);
          get().addChatMessage(`Игра: ${attacker.card.name} исцелил ${defender.card.name}!`);
          
          useAudio.getState().playCardPlay();
          return;
        }
        
        if (defender.owner === 'player') return;

        const hasRanged = attacker.card.ability?.effect === 'ranged' || attacker.card.ability?.effect === 'rush_ranged';
        
        const damageToDefender = attacker.currentAttack;
        const damageToAttacker = hasRanged ? 0 : defender.currentDefense;

        set((state) => ({
          battlefield: state.battlefield
            .map(unit => {
              if (unit.instanceId === attacker.instanceId) {
                return { ...unit, currentHealth: unit.currentHealth - damageToAttacker, hasAttacked: true };
              }
              if (unit.instanceId === defender.instanceId) {
                return { ...unit, currentHealth: unit.currentHealth - damageToDefender };
              }
              return unit;
            })
            .filter(unit => unit.currentHealth > 0),
          selectedUnit: null
        }));

        get().addLog(`${attacker.card.name} атаковал ${defender.card.name}${hasRanged ? ' (дистанция)' : ''}`);
        get().addChatMessage(`Игра: ${attacker.card.name} ${hasRanged ? 'стреляет в' : 'сражается с'} ${defender.card.name}!`);
        
        useAudio.getState().playAttack();
      } else {
        const tower = target as Tower;
        const enemyUnits = state.battlefield.filter(u => u.owner === 'ai');
        
        if (enemyUnits.length > 0) {
          get().addLog('Сначала уничтожьте вражеские юниты!');
          return;
        }

        if (tower.type === 'main') {
          const sideTowersDestroyed = state.ai.towers
            .filter(t => t.type === 'side')
            .every(t => t.isDestroyed);
          
          if (!sideTowersDestroyed) {
            get().addLog('Сначала уничтожьте боковые башни!');
            return;
          }
        }

        const damage = attacker.currentBuildingDamage;

        set((state) => ({
          ai: {
            ...state.ai,
            towers: state.ai.towers.map(t => {
              if (t.id === tower.id) {
                const newHealth = Math.max(0, t.currentHealth - damage);
                return {
                  ...t,
                  currentHealth: newHealth,
                  isDestroyed: newHealth === 0
                };
              }
              return t;
            })
          },
          battlefield: state.battlefield.map(unit =>
            unit.instanceId === attacker.instanceId ? { ...unit, hasAttacked: true } : unit
          ),
          selectedUnit: null
        }));

        const towerName = tower.position === 'left' ? 'левую' : tower.position === 'right' ? 'правую' : 'главную';
        get().addLog(`${attacker.card.name} нанёс урон ${towerName} башне: ${damage}`);
        get().addChatMessage(`Игра: ${attacker.card.name} наносит удар по ${towerName} башне, нанося ${damage} урона!`);

        useAudio.getState().playAttack();

        const mainTower = get().ai.towers.find(t => t.type === 'main');
        if (mainTower?.isDestroyed) {
          set({ phase: 'victory' });
          get().addLog('Победа! Вы уничтожили главную башню!');
          get().addChatMessage('Игра: Победа! Главная башня врага пала!');
          
          useAudio.getState().playVictory();
        }
      }
    },

    endTurn: () => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing' || state.isPaused) return;

      set((state) => ({
        turn: 'ai',
        battlefield: state.battlefield.map(unit => ({ ...unit, hasAttacked: false })),
        selectedCard: null,
        selectedUnit: null
      }));

      get().addLog("Ход противника...");
      get().addChatMessage("Игра: Противник готовит свой ход...");
      
      setTimeout(() => {
        get().aiTakeTurn();
      }, 1000);
    },

    aiTakeTurn: () => {
      let currentState = get();
      let attempts = 0;
      const maxAttempts = 10;
      
      while (attempts < maxAttempts) {
        currentState = get();
        const playableCards = currentState.ai.hand.filter(c => c.supplyCost <= currentState.ai.currentSupply && c.type === 'unit');
        
        if (playableCards.length === 0 || currentState.ai.currentSupply < 2) break;

        const cardToPlay = playableCards[Math.floor(Math.random() * playableCards.length)] as UnitCard;
        const hasRush = cardToPlay.ability?.effect === 'rush' || cardToPlay.ability?.effect === 'rush_ranged';

        const newUnit: PlayedUnit = {
          instanceId: `ai_unit_${Date.now()}_${Math.random()}`,
          card: cardToPlay,
          currentHealth: cardToPlay.health,
          currentAttack: cardToPlay.attack,
          currentDefense: cardToPlay.defense,
          currentBuildingDamage: cardToPlay.buildingDamage,
          hasAttacked: !hasRush,
          owner: 'ai'
        };

        set((state) => ({
          ai: {
            ...state.ai,
            currentSupply: state.ai.currentSupply - cardToPlay.supplyCost,
            hand: state.ai.hand.filter(c => c !== cardToPlay),
            deckQueue: [...state.ai.deckQueue, cardToPlay]
          },
          battlefield: [...state.battlefield, newUnit]
        }));

        get().addLog(`Противник призвал ${cardToPlay.name}`);
        
        useAudio.getState().playCardPlay();
        
        attempts++;
      }

      const aiUnits = get().battlefield.filter(u => u.owner === 'ai' && !u.hasAttacked);
      const playerUnits = get().battlefield.filter(u => u.owner === 'player');

      for (const aiUnit of aiUnits) {
        if (playerUnits.length > 0) {
          const target = playerUnits[Math.floor(Math.random() * playerUnits.length)];
          const hasRanged = aiUnit.card.ability?.effect === 'ranged' || aiUnit.card.ability?.effect === 'rush_ranged';
          
          const damageToTarget = aiUnit.currentAttack;
          const damageToAI = hasRanged ? 0 : target.currentDefense;

          set((state) => ({
            battlefield: state.battlefield
              .map(unit => {
                if (unit.instanceId === aiUnit.instanceId) {
                  return { ...unit, currentHealth: unit.currentHealth - damageToAI, hasAttacked: true };
                }
                if (unit.instanceId === target.instanceId) {
                  return { ...unit, currentHealth: unit.currentHealth - damageToTarget };
                }
                return unit;
              })
              .filter(unit => unit.currentHealth > 0)
          }));

          get().addLog(`${aiUnit.card.name} противника атаковал ${target.card.name}${hasRanged ? ' (дистанция)' : ''}`);
          
          useAudio.getState().playHit();
        } else {
          const playerTowers = get().player.towers.filter(t => !t.isDestroyed);
          const sideTowers = playerTowers.filter(t => t.type === 'side');
          
          let targetTower: Tower | undefined;
          if (sideTowers.length > 0) {
            targetTower = sideTowers[Math.floor(Math.random() * sideTowers.length)];
          } else {
            targetTower = playerTowers.find(t => t.type === 'main');
          }

          if (targetTower) {
            const damage = aiUnit.currentBuildingDamage;

            set((state) => ({
              player: {
                ...state.player,
                towers: state.player.towers.map(t => {
                  if (t.id === targetTower.id) {
                    const newHealth = Math.max(0, t.currentHealth - damage);
                    return {
                      ...t,
                      currentHealth: newHealth,
                      isDestroyed: newHealth === 0
                    };
                  }
                  return t;
                })
              },
              battlefield: state.battlefield.map(unit =>
                unit.instanceId === aiUnit.instanceId ? { ...unit, hasAttacked: true } : unit
              )
            }));

            const towerName = targetTower.position === 'left' ? 'левую' : targetTower.position === 'right' ? 'правую' : 'главную';
            get().addLog(`Противник атаковал вашу ${towerName} башню, нанеся ${damage} урона`);

            useAudio.getState().playHit();

            const mainTower = get().player.towers.find(t => t.type === 'main');
            if (mainTower?.isDestroyed) {
              set({ phase: 'defeat' });
              get().addLog('Поражение! Ваша главная башня была уничтожена!');
              get().addChatMessage('Игра: Поражение! Ваша главная башня пала...');
              
              useAudio.getState().playDefeat();
              return;
            }
          }
        }
      }

      setTimeout(() => {
        const newTurnNumber = get().turnNumber + 1;
        const newMaxSupply = Math.min(12, 3 + (newTurnNumber - 1) * 4);

        set((state) => {
          const playerHand = [...state.player.hand];
          const playerDeckQueue = [...state.player.deckQueue];
          const cardsToDrawPlayer = 4 - playerHand.length;
          
          for (let i = 0; i < cardsToDrawPlayer; i++) {
            if (playerDeckQueue.length > 0) {
              playerHand.push(playerDeckQueue.shift()!);
            } else if (state.player.deck.length > 0) {
              const shuffledDeck = shuffleDeck([...state.player.deck]);
              playerDeckQueue.push(...shuffledDeck);
              if (playerDeckQueue.length > 0) {
                playerHand.push(playerDeckQueue.shift()!);
              }
            }
          }

          const aiHand = [...state.ai.hand];
          const aiDeckQueue = [...state.ai.deckQueue];
          const cardsToDrawAI = 4 - aiHand.length;
          
          for (let i = 0; i < cardsToDrawAI; i++) {
            if (aiDeckQueue.length > 0) {
              aiHand.push(aiDeckQueue.shift()!);
            } else if (state.ai.deck.length > 0) {
              const shuffledDeck = shuffleDeck([...state.ai.deck]);
              aiDeckQueue.push(...shuffledDeck);
              if (aiDeckQueue.length > 0) {
                aiHand.push(aiDeckQueue.shift()!);
              }
            }
          }

          return {
            turn: 'player',
            turnNumber: newTurnNumber,
            player: {
              ...state.player,
              currentSupply: newMaxSupply,
              maxSupply: newMaxSupply,
              hand: playerHand,
              deck: state.player.deck,
              deckQueue: playerDeckQueue
            },
            ai: {
              ...state.ai,
              currentSupply: newMaxSupply,
              maxSupply: newMaxSupply,
              hand: aiHand,
              deck: state.ai.deck,
              deckQueue: aiDeckQueue
            },
            battlefield: state.battlefield.map(unit => ({ ...unit, hasAttacked: false }))
          };
        });

        get().addLog(`Ход ${newTurnNumber} - Ваш ход`);
      }, 500);
    },

    resetGame: () => {
      set({
        phase: 'menu',
        turn: 'player',
        turnNumber: 1,
        player: createInitialPlayerState(),
        ai: createInitialPlayerState(),
        battlefield: [],
        selectedCard: null,
        selectedUnit: null,
        combatLog: []
      });
    }
  }))
);

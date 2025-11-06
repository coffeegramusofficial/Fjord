import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameCard, UnitCard, BonusCard } from '@shared/cardGame';
import { ALL_CARDS, UNIT_CARDS, BONUS_CARDS, getDefaultDeck } from '@shared/cardDatabase';
import { PlayerCollection, DEFAULT_DECK_ID, isValidDeck } from '@shared/deckBuilder';

interface DeckBuilderState {
  collection: PlayerCollection;
  currentDeck: GameCard[];
  lootboxCount: number;
  coins: number;
  
  initializeCollection: () => void;
  addCardToDeck: (card: GameCard) => boolean;
  removeCardFromDeck: (card: GameCard) => void;
  saveDeck: (name: string) => void;
  loadDeck: (deckId: string) => void;
  resetDeck: () => void;
  getActiveDeck: () => GameCard[];
  previewLootboxReward: () => { card: GameCard; isDuplicate: boolean } | null;
  claimLootboxReward: (card: GameCard, isDuplicate: boolean) => void;
  unlockCard: (cardId: string) => void;
  isCardUnlocked: (cardId: string) => boolean;
  addLootbox: () => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
}

const INITIAL_UNLOCKED_CARDS = getDefaultDeck().map(c => c.id);

export const useDeckBuilder = create<DeckBuilderState>()(
  persist(
    (set, get) => ({
      collection: {
        unlockedCards: INITIAL_UNLOCKED_CARDS,
        customDecks: {
          [DEFAULT_DECK_ID]: getDefaultDeck()
        },
        activeDeckId: DEFAULT_DECK_ID
      },
      currentDeck: [],
      lootboxCount: 10,
      coins: 100,

      initializeCollection: () => {
        const defaultDeck = getDefaultDeck();
        set({
          collection: {
            unlockedCards: INITIAL_UNLOCKED_CARDS,
            customDecks: {
              [DEFAULT_DECK_ID]: defaultDeck
            },
            activeDeckId: DEFAULT_DECK_ID
          },
          currentDeck: [...defaultDeck],
          lootboxCount: 10,
          coins: 100
        });
      },

      addCardToDeck: (card: GameCard): boolean => {
        const state = get();
        const currentCount = state.currentDeck.filter(c => c.id === card.id).length;
        const maxCopies = 2;
        
        if (currentCount >= maxCopies) return false;
        if (state.currentDeck.length >= 16) return false;
        
        set({
          currentDeck: [...state.currentDeck, card]
        });
        return true;
      },

      removeCardFromDeck: (card: GameCard) => {
        set((state) => {
          const index = state.currentDeck.findIndex(c => c.id === card.id);
          if (index === -1) return state;
          
          const newDeck = [...state.currentDeck];
          newDeck.splice(index, 1);
          return { currentDeck: newDeck };
        });
      },

      saveDeck: (name: string) => {
        const state = get();
        if (!isValidDeck(state.currentDeck)) {
          console.error('Неправильная колода: должно быть 16 карт');
          return;
        }
        
        const deckId = name.toLowerCase().replace(/\s+/g, '_');
        
        set((state) => ({
          collection: {
            ...state.collection,
            customDecks: {
              ...state.collection.customDecks,
              [deckId]: [...state.currentDeck]
            },
            activeDeckId: deckId
          }
        }));
      },

      loadDeck: (deckId: string) => {
        const state = get();
        const deck = state.collection.customDecks[deckId];
        
        if (deck) {
          set({
            currentDeck: [...deck],
            collection: {
              ...state.collection,
              activeDeckId: deckId
            }
          });
        }
      },

      resetDeck: () => {
        set({ currentDeck: [] });
      },

      getActiveDeck: () => {
        const state = get();
        const activeDeck = state.collection.customDecks[state.collection.activeDeckId];
        return activeDeck || getDefaultDeck();
      },

      previewLootboxReward: () => {
        const state = get();
        if (state.lootboxCount <= 0) return null;
        
        const rarityWeights = {
          common: 50,
          rare: 30,
          epic: 15,
          legendary: 5,
          covert: 5
        };
        
        const totalWeight = ALL_CARDS.reduce((sum, card) => sum + rarityWeights[card.rarity], 0);
        let random = Math.random() * totalWeight;
        
        let selectedCard = ALL_CARDS[0];
        for (const card of ALL_CARDS) {
          random -= rarityWeights[card.rarity];
          if (random <= 0) {
            selectedCard = card;
            break;
          }
        }
        
        const isDuplicate = state.collection.unlockedCards.includes(selectedCard.id);
        
        return { card: selectedCard, isDuplicate };
      },

      claimLootboxReward: (card: GameCard, isDuplicate: boolean) => {
        const state = get();
        if (state.lootboxCount <= 0) return;
        
        if (isDuplicate) {
          set((state) => ({ 
            lootboxCount: state.lootboxCount - 1,
            coins: state.coins + 20
          }));
        } else {
          set((state) => ({
            collection: {
              ...state.collection,
              unlockedCards: [...state.collection.unlockedCards, card.id]
            },
            lootboxCount: state.lootboxCount - 1
          }));
        }
      },

      unlockCard: (cardId: string) => {
        set((state) => {
          if (state.collection.unlockedCards.includes(cardId)) {
            return state;
          }
          return {
            collection: {
              ...state.collection,
              unlockedCards: [...state.collection.unlockedCards, cardId]
            }
          };
        });
      },

      isCardUnlocked: (cardId: string) => {
        const state = get();
        return state.collection.unlockedCards.includes(cardId);
      },

      addLootbox: () => {
        set((state) => ({ lootboxCount: state.lootboxCount + 1 }));
      },

      addCoins: (amount: number) => {
        set((state) => ({ coins: state.coins + amount }));
      },

      spendCoins: (amount: number) => {
        const state = get();
        if (state.coins < amount) return false;
        set({ coins: state.coins - amount });
        return true;
      }
    }),
    {
      name: 'deck-builder-storage'
    }
  )
);

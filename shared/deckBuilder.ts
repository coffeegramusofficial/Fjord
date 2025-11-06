import { GameCard, UnitCard, BonusCard } from './cardGame';

export interface PlayerCollection {
  unlockedCards: string[];
  customDecks: {
    [key: string]: GameCard[];
  };
  activeDeckId: string;
}

export const DEFAULT_DECK_ID = 'starter';

export function isValidDeck(deck: GameCard[]): boolean {
  return deck.length === 16;
}

export function createEmptyDeck(): GameCard[] {
  return [];
}

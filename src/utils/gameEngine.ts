import { Player, GameConfig, GameState, WordCategory } from '../types';
import { shuffle, pickRandomWord, pickRandomCategory } from './randomizer';
import { WORD_PACKS, getCategoryById } from '../data/wordPacks';

export function createGame(playerNames: string[], imposterCount: number, selectedCategoryId?: string): GameState {
  const safeImposterCount = Math.max(1, Math.min(imposterCount, Math.floor(playerNames.length / 2)));
  const players: Player[] = playerNames.map((name, index) => ({ id: index, name: name.trim(), isImposter: false }));
  const shuffled = shuffle(players);
  for (let i = 0; i < safeImposterCount; i++) {
    const originalPlayer = players.find(p => p.id === shuffled[i].id);
    if (originalPlayer) originalPlayer.isImposter = true;
  }
  const category: WordCategory = selectedCategoryId
    ? (getCategoryById(selectedCategoryId) ?? pickRandomCategory(WORD_PACKS))
    : pickRandomCategory(WORD_PACKS);
  const secretWord = pickRandomWord(category);
  const config: GameConfig = { players, imposterCount: safeImposterCount, secretWord, category };
  return { config, currentPlayerIndex: 0, allPlayersViewed: false };
}

export function advancePlayer(state: GameState): GameState {
  const next = state.currentPlayerIndex + 1;
  return { ...state, currentPlayerIndex: next, allPlayersViewed: next >= state.config.players.length };
}

export function getCurrentPlayer(state: GameState): Player {
  return state.config.players[state.currentPlayerIndex];
}

export function getImposters(state: GameState): Player[] {
  return state.config.players.filter(p => p.isImposter);
}

const fs = require("fs");
const path = require("path");
const root = __dirname;
function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log("wrote", rel);
}

write("src/types/index.ts", `import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

export type WordEntry = { word: string; hint?: string };
export type WordCategory = { id: string; name: string; emoji: string; language: 'nepali' | 'english' | 'mixed'; words: WordEntry[] };
export type Player = { id: number; name: string; isImposter: boolean };
export type GameConfig = { players: Player[]; imposterCount: number; secretWord: WordEntry; category: WordCategory };
export type GameState = { config: GameConfig; currentPlayerIndex: number; allPlayersViewed: boolean };

export type RootStackParamList = {
  Home: undefined;
  PlayerSetup: { preservedNames?: string[]; preservedImposterCount?: number; preservedCategoryId?: string } | undefined;
  CardReveal: { gameState: GameState };
  Result: { gameState: GameState };
};

export type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
export type PlayerSetupNavProp = NativeStackNavigationProp<RootStackParamList, 'PlayerSetup'>;
export type PlayerSetupRouteProp = RouteProp<RootStackParamList, 'PlayerSetup'>;
export type CardRevealNavProp = NativeStackNavigationProp<RootStackParamList, 'CardReveal'>;
export type CardRevealRouteProp = RouteProp<RootStackParamList, 'CardReveal'>;
export type ResultNavProp = NativeStackNavigationProp<RootStackParamList, 'Result'>;
export type ResultRouteProp = RouteProp<RootStackParamList, 'Result'>;
`);

write("src/utils/randomizer.ts", `import { WordCategory, WordEntry } from '../types';

export function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandomWord(category: WordCategory): WordEntry {
  return category.words[Math.floor(Math.random() * category.words.length)];
}

export function pickRandomCategory(packs: WordCategory[]): WordCategory {
  return packs[Math.floor(Math.random() * packs.length)];
}
`);

write("src/utils/gameEngine.ts", `import { Player, GameConfig, GameState, WordCategory } from '../types';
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
`);

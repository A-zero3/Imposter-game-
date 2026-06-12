import { WordCategory, WordEntry } from '../types';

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

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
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

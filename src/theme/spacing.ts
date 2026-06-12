import { ViewStyle } from 'react-native';

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64 } as const;
export const BorderRadius = { sm: 8, md: 14, lg: 22, xl: 32, full: 999 } as const;
export const Shadows: Record<string, ViewStyle> = {
  card: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 10 },
  goldGlow: { shadowColor: '#F59E51', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.50, shadowRadius: 16, elevation: 12 },
  button: { shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 6 },
  purpleGlow: { shadowColor: '#804A8A', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.45, shadowRadius: 14, elevation: 8 },
};

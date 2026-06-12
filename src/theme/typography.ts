import { TextStyle } from 'react-native';

export const Typography: Record<string, TextStyle> = {
  h1: { fontSize: 38, fontWeight: '900', letterSpacing: 2, lineHeight: 46 },
  h2: { fontSize: 28, fontWeight: '800', letterSpacing: 1, lineHeight: 36 },
  h3: { fontSize: 22, fontWeight: '700', letterSpacing: 0.5 },
  h4: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  bodyBold: { fontSize: 16, fontWeight: '700' },
  small: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  tiny: { fontSize: 12, fontWeight: '400' },
  wordDisplay: { fontSize: 44, fontWeight: '900', letterSpacing: 1, lineHeight: 52 },
  imposterText: { fontSize: 22, fontWeight: '800', letterSpacing: 3 },
  hintText: { fontSize: 14, fontWeight: '400', fontStyle: 'italic', lineHeight: 20 },
  badgeText: { fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  pillLabel: { fontSize: 14, fontWeight: '600', letterSpacing: 0.5 },
};

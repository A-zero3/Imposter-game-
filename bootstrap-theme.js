const fs = require("fs");
const path = require("path");
const root = __dirname;

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log("wrote", rel);
}

write("src/theme/colors.ts", `export const Colors = {
  purpleDark: '#3A0353',
  purpleMid: '#804A8A',
  purpleLight: '#9B59B6',
  goldLight: '#F8D299',
  goldDark: '#F59E51',
  darkBg: '#1E0030',
  cardBg: 'rgba(255,255,255,0.07)',
  overlay: 'rgba(0,0,0,0.65)',
  overlayLight: 'rgba(255,255,255,0.08)',
  imposterRed: '#FF4D4D',
  villagerGreen: '#5CDB95',
  warningYellow: '#FFD166',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.72)',
  textMuted: 'rgba(255,255,255,0.40)',
  textGold: '#F8D299',
  textDark: '#1A0025',
  textHint: 'rgba(30,0,48,0.65)',
  borderSubtle: 'rgba(255,255,255,0.12)',
  borderGold: 'rgba(248,210,153,0.45)',
} as const;
`);

write("src/theme/gradients.ts", `export const Gradients = {
  background: ['#1E0030', '#3A0353', '#4A1060'] as const,
  purpleCard: ['#804A8A', '#4A1065', '#3A0353'] as const,
  goldCard: ['#F8D299', '#F5B96A', '#F59E51'] as const,
  goldButton: ['#F8D299', '#F59E51'] as const,
  purpleButton: ['#804A8A', '#5A1A72'] as const,
  appIcon: ['#804A8A', '#3A0353', '#7A3A00', '#F59E51'] as const,
  splash: ['#1E0030', '#3A0353'] as const,
} as const;
`);

write("src/theme/typography.ts", `import { TextStyle } from 'react-native';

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
`);

write("src/theme/spacing.ts", `import { ViewStyle } from 'react-native';

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64 } as const;
export const BorderRadius = { sm: 8, md: 14, lg: 22, xl: 32, full: 999 } as const;
export const Shadows: Record<string, ViewStyle> = {
  card: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 10 },
  goldGlow: { shadowColor: '#F59E51', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.50, shadowRadius: 16, elevation: 12 },
  button: { shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 6 },
  purpleGlow: { shadowColor: '#804A8A', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.45, shadowRadius: 14, elevation: 8 },
};
`);

write("src/theme/index.ts", `export { Colors } from './colors';
export { Gradients } from './gradients';
export { Typography } from './typography';
export { Spacing, BorderRadius, Shadows } from './spacing';
`);

console.log("theme done");

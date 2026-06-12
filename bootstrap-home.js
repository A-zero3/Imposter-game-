const fs = require("fs");
const path = require("path");
const root = __dirname;
function write(rel, content) {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), content, "utf8");
  console.log("wrote", rel);
}

write("src/screens/HomeScreen.tsx", `import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import GradientBackground from '../components/GradientBackground';
import { Colors, Gradients, Typography, BorderRadius, Shadows, Spacing } from '../theme';
import { HomeNavProp } from '../types';

type Props = { navigation: HomeNavProp };

export default function HomeScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const play = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('PlayerSetup');
  };
  return (
    <GradientBackground>
      <View style={styles.content}>
        <View style={styles.logoSection}>
          <LinearGradient colors={[...Gradients.purpleCard]} style={[styles.logoCard, Shadows.goldGlow]}>
            <Text style={styles.logoText}>IMPOSTER</Text>
            <View style={styles.logoLine} />
          </LinearGradient>
        </View>
        <Text style={[Typography.h1, styles.title]}>IMPOSTER WHO?</Text>
        <Text style={[Typography.h4, styles.subtitle]}>Nepali Edition 🇳🇵</Text>
        <Text style={[Typography.small, styles.tagline]}>Who among you is hiding the truth?</Text>
        <TouchableOpacity onPress={play} activeOpacity={0.85} style={{ width: width * 0.8, marginTop: Spacing.xl }}>
          <LinearGradient colors={[...Gradients.goldButton]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={[styles.playButton, Shadows.button]}>
            <Text style={[Typography.h4, styles.playText]}>PLAY NOW</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
      <Text style={[Typography.tiny, styles.footer]}>3–10 players  •  Fully offline  •  Pass & Play</Text>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.lg },
  logoSection: { marginBottom: Spacing.lg },
  logoCard: { width: 160, height: 160, borderRadius: BorderRadius.xl, alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: 28, fontWeight: '900', color: Colors.textDark, letterSpacing: 1 },
  logoLine: { width: 80, height: 2, backgroundColor: Colors.goldDark, marginTop: Spacing.sm },
  title: { color: Colors.textPrimary, textAlign: 'center', letterSpacing: 3 },
  subtitle: { color: Colors.textGold, textAlign: 'center', marginTop: Spacing.sm },
  tagline: { color: Colors.textMuted, fontStyle: 'italic', textAlign: 'center', marginTop: Spacing.md },
  playButton: { paddingVertical: 16, borderRadius: BorderRadius.full, alignItems: 'center' },
  playText: { color: Colors.textDark, fontWeight: '700' },
  footer: { color: Colors.textMuted, textAlign: 'center', paddingBottom: Spacing.lg },
});
`);

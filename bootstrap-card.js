const fs = require("fs");
function write(rel, content) {
  fs.mkdirSync("src/screens", { recursive: true });
  fs.writeFileSync(rel, content, "utf8");
  console.log("wrote", rel);
}

write("src/screens/CardRevealScreen.tsx", `import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, BackHandler, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import GradientBackground from '../components/GradientBackground';
import GradientButton from '../components/GradientButton';
import { Colors, Gradients, Typography, BorderRadius, Shadows, Spacing } from '../theme';
import { advancePlayer, getCurrentPlayer } from '../utils/gameEngine';
import { CardRevealNavProp, CardRevealRouteProp, GameState } from '../types';

type Props = { navigation: CardRevealNavProp; route: CardRevealRouteProp };

function truncateName(name: string) {
  return name.length > 20 ? name.slice(0, 17) + '...' : name;
}

export default function CardRevealScreen({ navigation, route }: Props) {
  const { width, height } = useWindowDimensions();
  const [gameState, setGameState] = useState<GameState>(route.params.gameState);
  const [isRevealed, setIsRevealed] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  const player = getCurrentPlayer(gameState);
  const { config } = gameState;
  const displayName = truncateName(player.name);
  const wordLen = config.secretWord.word.length;
  const wordStyle = wordLen > 12 ? { ...Typography.wordDisplay, fontSize: 32, lineHeight: 40 } : Typography.wordDisplay;

  useEffect(() => {
    activateKeepAwakeAsync('card-reveal');
    return () => { deactivateKeepAwake('card-reveal'); };
  }, []);

  useEffect(() => {
    setIsRevealed(false);
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.85);
  }, [gameState.currentPlayerIndex]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub.remove();
  }, []);

  const revealCard = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsRevealed(true);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  };

  const handleDone = () => {
    const nextState = advancePlayer(gameState);
    if (nextState.allPlayersViewed) {
      navigation.navigate('Result', { gameState: nextState });
    } else {
      setIsRevealed(false);
      setGameState(nextState);
    }
  };

  if (!isRevealed) {
    return (
      <GradientBackground>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Player {gameState.currentPlayerIndex + 1} of {config.players.length}</Text>
        </View>
        <View style={styles.lockContainer}>
          <Text style={styles.lockEmoji}>🔒</Text>
          <Text style={[Typography.h2, styles.turnTitle]}>{displayName}'s Turn</Text>
          <Text style={[Typography.small, styles.turnSub]}>Turn the phone face-down, then tap when ready</Text>
          <TouchableOpacity onPress={revealCard} activeOpacity={0.85} style={{ width: width * 0.85, marginTop: Spacing.xl }}>
            <LinearGradient colors={[...Gradients.goldButton]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={[styles.revealBtn, Shadows.button]}>
              <Text style={[Typography.h4, { color: Colors.textDark, fontWeight: '700' }]}>TAP TO REVEAL 👆</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </GradientBackground>
    );
  }

  const cardW = width * 0.85;
  const cardH = height * 0.65;

  if (player.isImposter) {
    return (
      <GradientBackground>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }], alignSelf: 'center', marginTop: Spacing.xl }}>
          <LinearGradient colors={[...Gradients.purpleCard]} style={[styles.card, Shadows.purpleGlow, { width: cardW, minHeight: cardH }]}>
            <Text style={styles.imposterEmoji}>🕵️</Text>
            <Text style={[Typography.small, styles.youAre]}>YOU ARE THE</Text>
            <Text style={[Typography.imposterText, styles.imposterLabel]}>IMPOSTER</Text>
            <Text style={styles.categoryHint}>Category: {config.category.emoji} {config.category.name}</Text>
            <Text style={styles.advice}>Listen carefully. Try to guess the word!</Text>
            <View style={styles.cardFooter}>
              <GradientButton label="DONE — PASS PHONE 📲" onPress={handleDone} />
            </View>
          </LinearGradient>
        </Animated.View>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }], alignSelf: 'center', marginTop: Spacing.xl }}>
        <LinearGradient colors={[...Gradients.goldCard]} style={[styles.card, Shadows.goldGlow, { width: cardW, minHeight: cardH }]}>
          <View style={styles.catBadge}>
            <Text style={styles.catBadgeText}>{config.category.emoji} {config.category.name}</Text>
          </View>
          <Text style={[Typography.badgeText, styles.yourWord]}>YOUR WORD</Text>
          <Text style={[wordStyle, styles.secretWord]}>{config.secretWord.word}</Text>
          {config.secretWord.hint ? (
            <Text style={[Typography.hintText, styles.hint]}>( {config.secretWord.hint} )</Text>
          ) : null}
          <View style={styles.cardFooter}>
            <TouchableOpacity onPress={handleDone} style={styles.donePurple} activeOpacity={0.85}>
              <Text style={styles.donePurpleText}>DONE — PASS PHONE 📲</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  badge: { position: 'absolute', top: Spacing.lg, right: Spacing.md, backgroundColor: Colors.overlay, paddingHorizontal: 12, paddingVertical: 6, borderRadius: BorderRadius.full, zIndex: 10 },
  badgeText: { color: Colors.textGold, ...Typography.badgeText },
  lockContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.lg },
  lockEmoji: { fontSize: 64, marginBottom: Spacing.lg },
  turnTitle: { color: Colors.textPrimary, textAlign: 'center' },
  turnSub: { color: Colors.textMuted, fontStyle: 'italic', textAlign: 'center', marginTop: Spacing.sm },
  revealBtn: { paddingVertical: 18, borderRadius: BorderRadius.full, alignItems: 'center' },
  card: { borderRadius: BorderRadius.lg, padding: Spacing.lg, alignItems: 'center', justifyContent: 'space-between' },
  imposterEmoji: { fontSize: 56, marginTop: Spacing.md },
  youAre: { color: Colors.textPrimary, letterSpacing: 2, marginTop: Spacing.md },
  imposterLabel: { color: Colors.textGold, letterSpacing: 4, marginTop: Spacing.xs },
  categoryHint: { color: Colors.textMuted, fontSize: 14, marginTop: Spacing.lg },
  advice: { color: Colors.textMuted, fontStyle: 'italic', fontSize: 14, marginTop: Spacing.sm },
  catBadge: { backgroundColor: 'rgba(0,0,0,0.12)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: BorderRadius.full, marginTop: Spacing.sm },
  catBadgeText: { color: Colors.textDark, ...Typography.badgeText },
  yourWord: { color: Colors.textHint, letterSpacing: 3, marginTop: Spacing.xl, textTransform: 'uppercase' },
  secretWord: { color: Colors.textDark, textAlign: 'center', marginTop: Spacing.md, paddingHorizontal: Spacing.md },
  hint: { color: Colors.textHint, textAlign: 'center', marginTop: Spacing.md },
  cardFooter: { width: '100%', marginTop: Spacing.xl, marginBottom: Spacing.md },
  donePurple: { backgroundColor: Colors.purpleDark, opacity: 0.92, paddingVertical: 14, borderRadius: BorderRadius.full, alignItems: 'center' },
  donePurpleText: { color: Colors.textGold, fontWeight: '700', fontSize: 16 },
});
`);

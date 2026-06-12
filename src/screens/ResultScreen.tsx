import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, ScrollView } from 'react-native';
import GradientBackground from '../components/GradientBackground';
import GradientButton from '../components/GradientButton';
import { Colors, Typography, BorderRadius, Spacing } from '../theme';
import { getImposters } from '../utils/gameEngine';
import { ResultNavProp, ResultRouteProp } from '../types';

type Props = { navigation: ResultNavProp; route: ResultRouteProp };

export default function ResultScreen({ navigation, route }: Props) {
  const { gameState } = route.params;
  const imposters = getImposters(gameState);
  const [revealed, setRevealed] = useState(false);
  const anims = useRef(imposters.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    if (!revealed) return;
    const animations = imposters.map((_, i) =>
      Animated.timing(anims[i], { toValue: 1, duration: 400, delay: i * 150, useNativeDriver: true })
    );
    Animated.stagger(150, animations).start();
  }, [revealed]);

  if (!revealed) {
    return (
      <GradientBackground>
        <View style={styles.center}>
          <Text style={styles.bigEmoji}>🎭</Text>
          <Text style={[Typography.h3, styles.title]}>Everyone Has Seen Their Card!</Text>
          <Text style={[Typography.body, styles.sub]}>Time to discuss... then reveal the truth.</Text>
          <View style={{ width: '85%', marginTop: Spacing.xl }}>
            <GradientButton label="REVEAL IMPOSTERS 🔍" onPress={() => setRevealed(true)} />
          </View>
        </View>
      </GradientBackground>
    );
  }

  const names = gameState.config.players.map(p => p.name);

  return (
    <GradientBackground>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[Typography.h2, styles.revealTitle]}>THE IMPOSTERS WERE</Text>
        {imposters.map((imp, i) => (
          <Animated.View key={imp.id} style={[styles.imposterCard, { opacity: anims[i], transform: [{ translateY: anims[i].interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] }]}>
            <Text style={styles.impEmoji}>🕵️</Text>
            <View style={{ flex: 1 }}>
              <Text style={[Typography.h3, { color: Colors.textPrimary }]}>{imp.name}</Text>
              <Text style={styles.impBadge}>IMPOSTER</Text>
            </View>
          </Animated.View>
        ))}
        <Text style={[Typography.small, styles.wordLabel]}>The secret word was:</Text>
        <Text style={[Typography.h2, styles.secretWord]}>{gameState.config.secretWord.word}</Text>
        <Text style={[Typography.small, styles.catLine]}>{gameState.config.category.emoji} {gameState.config.category.name}</Text>
        <View style={{ marginTop: Spacing.xl, gap: Spacing.md }}>
          <GradientButton label="PLAY AGAIN" onPress={() => navigation.navigate('PlayerSetup', { preservedNames: names, preservedImposterCount: gameState.config.imposterCount, preservedCategoryId: gameState.config.category.id })} />
          <GradientButton label="HOME" variant="outlined" onPress={() => navigation.navigate('Home')} />
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.lg },
  bigEmoji: { fontSize: 80, marginBottom: Spacing.lg },
  title: { color: Colors.textPrimary, textAlign: 'center' },
  sub: { color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.sm },
  scroll: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  revealTitle: { color: Colors.textGold, textAlign: 'center', textTransform: 'uppercase', marginBottom: Spacing.lg },
  imposterCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,77,77,0.15)', borderWidth: 1, borderColor: Colors.imposterRed, borderRadius: BorderRadius.md, padding: Spacing.md, marginBottom: Spacing.md },
  impEmoji: { fontSize: 32, marginRight: Spacing.md },
  impBadge: { color: Colors.imposterRed, ...Typography.badgeText, marginTop: 4 },
  wordLabel: { color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.lg },
  secretWord: { color: Colors.textGold, textAlign: 'center', fontWeight: '800', marginTop: Spacing.sm },
  catLine: { color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.xs, marginBottom: Spacing.md },
});

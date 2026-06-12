const fs = require("fs");
function write(rel, content) {
  fs.mkdirSync("src/screens", { recursive: true });
  fs.writeFileSync(rel, content, "utf8");
  console.log("wrote", rel);
}

write("src/screens/PlayerSetupScreen.tsx", `import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import GradientBackground from '../components/GradientBackground';
import GradientButton from '../components/GradientButton';
import CategoryPill from '../components/CategoryPill';
import { Colors, Typography, BorderRadius, Spacing } from '../theme';
import { getNepaliCategories, getEnglishCategories } from '../data/wordPacks';
import { createGame } from '../utils/gameEngine';
import { PlayerSetupNavProp, PlayerSetupRouteProp } from '../types';

type Props = { navigation: PlayerSetupNavProp; route: PlayerSetupRouteProp };

const RANDOM = { id: 'random' as const, name: 'Random', emoji: '🔀' };
const categories = [...getNepaliCategories(), ...getEnglishCategories()];

export default function PlayerSetupScreen({ navigation, route }: Props) {
  const preserved = route.params;
  const [playerCount, setPlayerCount] = useState(preserved?.preservedNames?.length ?? 4);
  const [names, setNames] = useState<string[]>(() => {
    if (preserved?.preservedNames?.length) return [...preserved.preservedNames];
    return Array.from({ length: 4 }, (_, i) => '');
  });
  const [imposterCount, setImposterCount] = useState(preserved?.preservedImposterCount ?? 1);
  const [categoryId, setCategoryId] = useState(preserved?.preservedCategoryId ?? 'random');
  const [emptyIndexes, setEmptyIndexes] = useState<number[]>([]);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    setNames(prev => {
      const next = [...prev];
      while (next.length < playerCount) next.push('');
      return next.slice(0, playerCount);
    });
    if (playerCount <= 4 && imposterCount > 1) setImposterCount(1);
  }, [playerCount]);

  const allFilled = names.every(n => n.trim().length > 0);
  const twoImpostersDisabled = playerCount <= 4;

  const startGame = () => {
    const empty = names.map((n, i) => (n.trim() ? -1 : i)).filter(i => i >= 0);
    if (empty.length) {
      setEmptyIndexes(empty);
      scrollRef.current?.scrollTo({ y: 200, animated: true });
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const gameState = createGame(names, imposterCount, categoryId === 'random' ? undefined : categoryId);
    navigation.navigate('CardReveal', { gameState });
  };

  const Pill = ({ label, selected, onPress, disabled }: { label: string; selected: boolean; onPress: () => void; disabled?: boolean }) => (
    <TouchableOpacity onPress={onPress} disabled={disabled} style={{ opacity: disabled ? 0.35 : 1, marginRight: 8 }}>
      {selected ? (
        <LinearGradient colors={['#F8D299', '#F59E51']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.pill}>
          <Text style={[Typography.pillLabel, { color: Colors.textDark }]}>{label}</Text>
        </LinearGradient>
      ) : (
        <View style={[styles.pill, styles.pillUnselected]}>
          <Text style={[Typography.pillLabel, { color: Colors.textPrimary }]}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} hitSlop={12}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={[Typography.h3, styles.headerTitle]}>SETUP GAME</Text>
        <View style={{ width: 28 }} />
      </View>
      <ScrollView ref={scrollRef} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>How many players?</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
          {[3,4,5,6,7,8,9,10].map(n => (
            <Pill key={n} label={String(n)} selected={playerCount === n} onPress={() => setPlayerCount(n)} />
          ))}
        </ScrollView>

        <Text style={[styles.label, { marginTop: Spacing.lg }]}>Player Names</Text>
        {names.map((name, i) => (
          <View key={i} style={styles.nameRow}>
            <Text style={styles.playerLabel}>Player {i + 1}</Text>
            <TextInput
              value={name}
              onChangeText={t => { const next = [...names]; next[i] = t; setNames(next); setEmptyIndexes(e => e.filter(x => x !== i)); }}
              placeholder={\`Enter name\`}
              placeholderTextColor={Colors.textMuted}
              style={[styles.input, emptyIndexes.includes(i) && styles.inputError]}
            />
          </View>
        ))}

        <Text style={[styles.label, { marginTop: Spacing.lg }]}>How many imposters?</Text>
        <View style={styles.row}>
          <Pill label="1 Imposter" selected={imposterCount === 1} onPress={() => setImposterCount(1)} />
          <Pill label="2 Imposters" selected={imposterCount === 2} onPress={() => setImposterCount(2)} disabled={twoImpostersDisabled} />
        </View>

        <Text style={[styles.label, { marginTop: Spacing.lg }]}>Pick a category (or go Random)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
          <CategoryPill category={RANDOM} isSelected={categoryId === 'random'} onPress={() => setCategoryId('random')} />
          {categories.map(c => (
            <CategoryPill key={c.id} category={c} isSelected={categoryId === c.id} onPress={() => setCategoryId(c.id)} />
          ))}
        </ScrollView>

        <View style={{ marginTop: Spacing.xl, marginBottom: Spacing.xxl }}>
          <GradientButton label="START GAME →" onPress={startGame} disabled={!allFilled} />
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.md, paddingVertical: Spacing.md },
  back: { fontSize: 28, color: Colors.textGold },
  headerTitle: { color: Colors.textGold },
  scroll: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xl },
  label: { color: Colors.textSecondary, marginBottom: Spacing.sm, ...Typography.body },
  row: { flexDirection: 'row', flexWrap: 'nowrap' },
  pill: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: BorderRadius.full },
  pillUnselected: { backgroundColor: Colors.cardBg, borderWidth: 1, borderColor: Colors.borderGold },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  playerLabel: { width: 80, color: Colors.textGold, ...Typography.small },
  input: { flex: 1, backgroundColor: Colors.cardBg, borderWidth: 1, borderColor: Colors.borderSubtle, borderRadius: BorderRadius.md, padding: 12, color: Colors.textPrimary },
  inputError: { borderColor: Colors.imposterRed },
});
`);

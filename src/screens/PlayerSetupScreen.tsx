import React, { useState, useEffect, useRef } from 'react';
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

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 20;

export default function PlayerSetupScreen({ navigation, route }: Props) {
  const preserved = route.params;
  const [names, setNames] = useState<string[]>(() => {
    if (preserved?.preservedNames?.length) return [...preserved.preservedNames];
    return ['Player 1', 'Player 2', 'Player 3'];
  });
  const [imposterCount, setImposterCount] = useState(preserved?.preservedImposterCount ?? 1);
  const [categoryId, setCategoryId] = useState(preserved?.preservedCategoryId ?? 'random');
  const [emptyIndexes, setEmptyIndexes] = useState<number[]>([]);
  const [addPlayerText, setAddPlayerText] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (names.length <= 4 && imposterCount > 1) setImposterCount(1);
  }, [names.length]);

  const allFilled = names.every(n => n.trim().length > 0);
  const twoImpostersDisabled = names.length <= 4;

  const updateName = (index: number, text: string) => {
    const next = [...names];
    next[index] = text;
    setNames(next);
    setEmptyIndexes(e => e.filter(x => x !== index));
  };

  const removePlayer = (index: number) => {
    if (names.length <= MIN_PLAYERS) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNames(prev => prev.filter((_, i) => i !== index));
    setEmptyIndexes(e => e.filter(x => x !== index).map(x => (x > index ? x - 1 : x)));
  };

  const addPlayer = () => {
    const trimmed = addPlayerText.trim();
    if (!trimmed || names.length >= MAX_PLAYERS) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNames(prev => [...prev, trimmed]);
    setAddPlayerText('');
  };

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
        <View style={styles.playerSectionHeader}>
          <Text style={styles.label}>Player Names</Text>
          <Text style={styles.playerRange}>{MIN_PLAYERS}-{MAX_PLAYERS} players</Text>
        </View>
        <Text style={styles.editHint}>Tap a name to edit</Text>

        {names.map((name, i) => {
          const canRemove = names.length > MIN_PLAYERS;
          return (
            <View key={i} style={styles.playerRow}>
              <View style={[styles.playerPill, emptyIndexes.includes(i) && styles.playerPillError]}>
                <Text style={styles.pencilIcon}>✏️</Text>
                <TextInput
                  value={name}
                  onChangeText={t => updateName(i, t)}
                  placeholder={`Player ${i + 1}`}
                  placeholderTextColor={Colors.textMuted}
                  style={styles.playerInput}
                />
              </View>
              {canRemove ? (
                <TouchableOpacity onPress={() => removePlayer(i)} hitSlop={10} style={styles.deleteBtn}>
                  <Text style={styles.deleteIcon}>✕</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.deleteBtn} />
              )}
            </View>
          );
        })}

        <View style={styles.addRow}>
          <TextInput
            value={addPlayerText}
            onChangeText={setAddPlayerText}
            placeholder="Add player name"
            placeholderTextColor={Colors.textMuted}
            style={styles.addInput}
            onSubmitEditing={addPlayer}
            returnKeyType="done"
          />
          <TouchableOpacity
            onPress={addPlayer}
            disabled={!addPlayerText.trim() || names.length >= MAX_PLAYERS}
            style={{ opacity: !addPlayerText.trim() || names.length >= MAX_PLAYERS ? 0.4 : 1 }}
          >
            <LinearGradient colors={['#F8D299', '#F59E51']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.addBtn}>
              <Text style={styles.addBtnText}>+</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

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
  playerSectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  playerRange: { color: Colors.textMuted, ...Typography.small },
  editHint: { color: Colors.textMuted, ...Typography.small, marginBottom: Spacing.sm },
  playerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  playerPill: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg, borderRadius: BorderRadius.full, paddingVertical: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: Colors.borderSubtle },
  playerPillError: { borderColor: Colors.imposterRed },
  pencilIcon: { marginRight: 10, fontSize: 14 },
  playerInput: { flex: 1, color: Colors.textPrimary, padding: 0, ...Typography.body },
  deleteBtn: { width: 36, alignItems: 'center', justifyContent: 'center' },
  deleteIcon: { color: Colors.imposterRed, fontSize: 20, fontWeight: '700' },
  addRow: { flexDirection: 'row', alignItems: 'center', borderRadius: BorderRadius.full, borderWidth: 2, borderColor: '#F8D299', paddingVertical: 8, paddingHorizontal: 8, paddingLeft: 16, marginTop: Spacing.sm },
  addInput: { flex: 1, color: Colors.textPrimary, padding: 0, ...Typography.body },
  addBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  addBtnText: { color: Colors.textDark, fontSize: 22, fontWeight: '700', marginTop: -2 },
});
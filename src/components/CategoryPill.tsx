import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { WordCategory } from '../types';
import { Colors, Gradients, Typography, BorderRadius } from '../theme';

export type PillCategory = WordCategory | { id: 'random'; name: string; emoji: string };

type Props = { category: PillCategory; isSelected: boolean; onPress: () => void };

export default function CategoryPill({ category, isSelected, onPress }: Props) {
  const label = category.emoji + ' ' + category.name;
  if (isSelected) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <LinearGradient colors={[...Gradients.goldButton]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.pill}>
          <Text style={[Typography.pillLabel, styles.selectedText]}>{label}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity onPress={onPress} style={styles.pillUnselected} activeOpacity={0.8}>
      <Text style={[Typography.pillLabel, styles.unselectedText]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: BorderRadius.full, marginRight: 8 },
  pillUnselected: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: BorderRadius.full, marginRight: 8, backgroundColor: Colors.cardBg, borderWidth: 1, borderColor: Colors.borderGold },
  selectedText: { color: Colors.textDark },
  unselectedText: { color: Colors.textPrimary },
});

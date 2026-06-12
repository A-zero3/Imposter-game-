import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors, Gradients, Typography, BorderRadius, Shadows } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'gold' | 'purple' | 'outlined';
  disabled?: boolean;
  style?: ViewStyle;
};

export default function GradientButton({ label, onPress, variant = 'gold', disabled = false, style }: Props) {
  const handlePress = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  if (variant === 'outlined') {
    return (
      <TouchableOpacity onPress={handlePress} disabled={disabled} style={[styles.outlined, Shadows.button, disabled && styles.disabled, style]} activeOpacity={0.8}>
        <Text style={[Typography.h4, styles.outlinedText]}>{label}</Text>
      </TouchableOpacity>
    );
  }

  const colors = (disabled ? ['#888888', '#666666'] : variant === 'purple' ? Gradients.purpleButton : Gradients.goldButton) as readonly [string, string, ...string[]];
  const textColor = variant === 'purple' ? Colors.textPrimary : Colors.textDark;

  return (
    <TouchableOpacity onPress={handlePress} disabled={disabled} activeOpacity={0.8} style={[styles.wrapper, disabled && styles.disabled, style]}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={[styles.button, Shadows.button]}>
        <Text style={[Typography.h4, { color: textColor, fontWeight: '700', textAlign: 'center' }]}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: { borderRadius: BorderRadius.full, overflow: 'hidden' },
  button: { paddingVertical: 14, paddingHorizontal: 24, borderRadius: BorderRadius.full, alignItems: 'center' },
  outlined: { paddingVertical: 14, paddingHorizontal: 24, borderRadius: BorderRadius.full, borderWidth: 1.5, borderColor: Colors.borderGold, alignItems: 'center' },
  outlinedText: { color: Colors.textGold, fontWeight: '700' },
  disabled: { opacity: 0.4 },
});

import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Gradients } from '../theme';

type Props = { children: React.ReactNode; style?: ViewStyle };

export default function GradientBackground({ children, style }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient colors={[...Gradients.background]} style={[styles.container, { paddingTop: insets.top }, style]}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });

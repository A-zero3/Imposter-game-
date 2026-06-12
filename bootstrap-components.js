const fs = require("fs");
const path = require("path");
const root = __dirname;
function write(rel, content) {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), content, "utf8");
  console.log("wrote", rel);
}

write("src/components/GradientBackground.tsx", `import React from 'react';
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
`);

write("src/components/GradientButton.tsx", `import React from 'react';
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

  const colors = disabled ? ['#888888', '#666666'] : variant === 'purple' ? [...Gradients.purpleButton] : [...Gradients.goldButton];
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
`);

write("src/components/CategoryPill.tsx", `import React from 'react';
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
`);

write("src/navigation/AppNavigator.tsx", `import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import PlayerSetupScreen from '../screens/PlayerSetupScreen';
import CardRevealScreen from '../screens/CardRevealScreen';
import ResultScreen from '../screens/ResultScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: 'transparent' } }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="PlayerSetup" component={PlayerSetupScreen} />
        <Stack.Screen name="CardReveal" component={CardRevealScreen} />
        <Stack.Screen name="Result" component={ResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
`);

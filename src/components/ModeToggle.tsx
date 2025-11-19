import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CalculationMode } from '../types';
import {
  COLORS,
  BORDER_RADIUS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
} from '../constants/theme';

interface ModeToggleProps {
  mode: CalculationMode;
  onModeChange: (mode: CalculationMode) => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onModeChange }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.option}
        onPress={() => onModeChange('life')}
        activeOpacity={0.8}
      >
        {mode === 'life' ? (
          <LinearGradient
            colors={[COLORS.neonGreen, COLORS.neonBlue]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.activeOption}
          >
            <Text style={[styles.text, styles.activeText]}>24h Life</Text>
          </LinearGradient>
        ) : (
          <View style={styles.inactiveOption}>
            <Text style={styles.text}>24h Life</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => onModeChange('work')}
        activeOpacity={0.8}
      >
        {mode === 'work' ? (
          <LinearGradient
            colors={[COLORS.neonPurple, COLORS.neonPink]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.activeOption}
          >
            <Text style={[styles.text, styles.activeText]}>Work Hours</Text>
          </LinearGradient>
        ) : (
          <View style={styles.inactiveOption}>
            <Text style={styles.text}>Work Hours</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.backgroundCard,
    borderRadius: BORDER_RADIUS.md,
    padding: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  option: {
    flex: 1,
  },
  activeOption: {
    borderRadius: BORDER_RADIUS.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  inactiveOption: {
    borderRadius: BORDER_RADIUS.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  text: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.textSecondary,
  },
  activeText: {
    color: COLORS.background,
  },
});

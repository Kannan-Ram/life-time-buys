import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  COLORS,
  BORDER_RADIUS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  SHADOWS,
} from '../constants/theme';

interface NeonButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[size]];

    if (disabled) {
      return [...baseStyle, styles.disabled];
    }

    if (variant === 'outline') {
      return [...baseStyle, styles.outline];
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.text, styles[`${size}Text`]];

    if (variant === 'outline') {
      return [...baseStyle, styles.outlineText];
    }

    return baseStyle;
  };

  const renderContent = () => (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.text} />
      ) : (
        <Text style={[getTextStyle(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );

  if (variant === 'primary' && !disabled) {
    return (
      <LinearGradient
        colors={[COLORS.neonGreen, COLORS.neonBlue]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.button, styles[size], style, SHADOWS.neonGreen]}
      >
        <TouchableOpacity onPress={onPress} disabled={loading} activeOpacity={0.8}>
          {loading ? (
            <ActivityIndicator color={COLORS.background} />
          ) : (
            <Text style={[getTextStyle(), { color: COLORS.background }, textStyle]}>
              {title}
            </Text>
          )}
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  if (variant === 'secondary' && !disabled) {
    return (
      <LinearGradient
        colors={[COLORS.neonPurple, COLORS.neonPink]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.button, styles[size], style, SHADOWS.neonPurple]}
      >
        <TouchableOpacity onPress={onPress} disabled={loading} activeOpacity={0.8}>
          {loading ? (
            <ActivityIndicator color={COLORS.background} />
          ) : (
            <Text style={[getTextStyle(), { color: COLORS.background }, textStyle]}>
              {title}
            </Text>
          )}
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return renderContent();
};

const styles = StyleSheet.create({
  button: {
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  medium: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  large: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.neonGreen,
  },
  disabled: {
    backgroundColor: COLORS.textMuted,
    opacity: 0.5,
  },
  text: {
    fontWeight: FONT_WEIGHTS.bold,
    textAlign: 'center',
  },
  smallText: {
    fontSize: FONT_SIZES.sm,
  },
  mediumText: {
    fontSize: FONT_SIZES.md,
  },
  largeText: {
    fontSize: FONT_SIZES.lg,
  },
  outlineText: {
    color: COLORS.neonGreen,
  },
});

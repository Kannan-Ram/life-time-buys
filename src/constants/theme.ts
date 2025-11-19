import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  // Dark backgrounds
  background: '#06070F',
  backgroundAlt: '#0A0D18',
  backgroundCard: 'rgba(10, 13, 24, 0.6)',

  // Neon accents
  neonGreen: '#00FFA3',
  neonPurple: '#7C4DFF',
  neonBlue: '#00D4FF',
  neonPink: '#FF006E',

  // UI colors
  text: '#FFFFFF',
  textSecondary: '#B0B8C8',
  textMuted: '#6B7280',
  border: 'rgba(0, 255, 163, 0.2)',
  borderPurple: 'rgba(124, 77, 255, 0.2)',

  // Status colors
  error: '#FF4757',
  success: '#00FFA3',
  warning: '#FFB800',

  // Overlays
  overlay: 'rgba(0, 0, 0, 0.5)',
  glass: 'rgba(255, 255, 255, 0.05)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
  huge: 48,
  massive: 72,
};

export const FONT_WEIGHTS = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  black: '900' as const,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const SHADOWS = {
  neonGreen: {
    shadowColor: COLORS.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  neonPurple: {
    shadowColor: COLORS.neonPurple,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
};

export const SCREEN = {
  width,
  height,
  isSmall: width < 375,
  isMedium: width >= 375 && width < 768,
  isLarge: width >= 768,
};

export const ANIMATION = {
  fast: 200,
  medium: 300,
  slow: 500,
};

// Glassmorphism effect helper
export const createGlassStyle = (borderColor: string = COLORS.border) => ({
  backgroundColor: COLORS.backgroundCard,
  borderWidth: 1,
  borderColor,
  backdropFilter: 'blur(10px)',
});

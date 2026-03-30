export const colors = {
  // Base
  background: '#0A0A0F',
  surface: '#141420',
  surfaceLight: '#1E1E2E',
  surfaceLighter: '#2A2A3E',

  // Text
  text: '#FFFFFF',
  textSecondary: '#9A9AB0',
  textMuted: '#5A5A70',

  // Accents
  purple: '#8B5CF6',
  purpleLight: '#A78BFA',
  purpleDark: '#7C3AED',
  neonGreen: '#22D55A',
  neonGreenDark: '#16A34A',
  hotPink: '#EC4899',
  hotPinkDark: '#DB2777',
  cyan: '#06B6D4',
  orange: '#F97316',
  red: '#EF4444',

  // Utility
  border: '#2A2A3E',
  overlay: 'rgba(0, 0, 0, 0.7)',
  card: 'rgba(20, 20, 32, 0.8)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
  hero: 36,
} as const;

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const COLORS = {
  background: '#FAF7FB',
  surface: '#FFFFFF',
  surfaceSoft: '#F3ECF6',
  primary: '#7A4E7D',
  primarySoft: '#F2E5F3',
  accent: '#D96B82',
  favorite: '#D96B82',
  rating: '#D99B26',
  textPrimary: '#241B26',
  textSecondary: '#5A4A5E',
  textMuted: '#8B7B8F',
  border: '#E8DCEB',
  danger: '#C94A63',
  success: '#3D8B74',
} as const;

export const FONT_SIZES = {
  xs: 12,
  sm: 13,
  md: 14,
  base: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const RADIUS = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 20,
  pill: 999,
} as const;

export const Fonts = { mono: 'monospace' };
export const Spacing = { three: 12 };

export const Colors = {
  light: {
    text: COLORS.textPrimary,
    background: COLORS.background,
    tint: COLORS.primary,
    icon: COLORS.textSecondary,
    tabIconDefault: COLORS.textMuted,
    tabIconSelected: COLORS.primary,
  },
  dark: {
    text: '#F7F1F8',
    background: '#18121A',
    tint: '#C98FD0',
    icon: '#C4B3C7',
    tabIconDefault: '#8F7E93',
    tabIconSelected: '#C98FD0',
  },
} as const;
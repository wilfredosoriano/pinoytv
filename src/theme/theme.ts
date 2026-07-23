export const colors = {
  bg: '#0A0A0F',
  bgAlt: '#0D0E14',
  surface: '#1A1B23',
  surfaceAlt: '#22232D',
  border: '#2A2B36',

  primary: '#CE1126',
  primaryLight: '#E8384F',
  secondary: '#0038A8',

  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',

  live: '#E8384F',
  success: '#22C55E',
  warning: '#F59E0B',

  category: {
    all: { bg: '#3A1015', icon: '#E8384F' },
    news: { bg: '#0F1A3A', icon: '#3B82F6' },
    entertainment: { bg: '#2A1240', icon: '#A855F7' },
    sports: { bg: '#0F3A20', icon: '#22C55E' },
    publicService: { bg: '#3A2A0A', icon: '#F59E0B' },
    religious: { bg: '#0A3A38', icon: '#14B8A6' },
    kids: { bg: '#3A0F28', icon: '#EC4899' },
    music: { bg: '#1A1440', icon: '#6366F1' },
  },
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const;

export const fontSize = {
  screenTitle: 20,
  sectionHeader: 16,
  viewAll: 13,
  body: 15,
  subtitle: 13,
  caption: 12,
  badge: 10,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export type CategoryKey = keyof typeof colors.category;

export const theme = { colors, spacing, radius, fontSize, fontWeight };
export default theme;

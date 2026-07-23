// Plain-JS token source consumed by tailwind.config.js (CJS, no TS syntax).
// Kept in sync with theme.ts by hand — this file is the single source of
// truth for raw values; theme.ts re-exports these with TS types for app code.
module.exports = {
  colors: {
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
  },
  spacing: { 0: '0px', 1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '20px', 6: '24px', 8: '32px', 10: '40px', 12: '48px' },
  radius: { sm: '8px', md: '12px', lg: '16px', full: '9999px' },
  fontSize: { screenTitle: '20px', sectionHeader: '16px', viewAll: '13px', body: '15px', subtitle: '13px', caption: '12px', badge: '10px' },
};

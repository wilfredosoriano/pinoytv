const { colors, spacing, radius, fontSize } = require('./src/theme/theme.tokens.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ...colors,
        category: colors.category,
      },
      spacing,
      borderRadius: radius,
      fontSize,
    },
  },
  plugins: [],
};

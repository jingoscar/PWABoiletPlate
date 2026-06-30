import type { Config } from 'tailwindcss';

const config: Config = {
  // Enable class-based dark mode (toggled by adding 'dark' to <html>)
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Add project-specific design tokens here.
      // Keep this minimal — prefer Tailwind defaults.
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // Safe-area helpers for mobile notch / home-indicator
      spacing: {
        'safe-top':    'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left':   'env(safe-area-inset-left)',
        'safe-right':  'env(safe-area-inset-right)',
      },
    },
  },
  plugins: [],
};

export default config;

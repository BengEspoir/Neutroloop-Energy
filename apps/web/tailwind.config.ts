import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './features/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: 'var(--color-forest)',
        eco: 'var(--color-eco)',
        lime: 'var(--color-lime)',
        mint: 'var(--color-mint)',
        charcoal: 'var(--color-charcoal)',
        gray: 'var(--color-gray)',
        'gray-strong': 'var(--color-gray-strong)',
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        surface: 'var(--color-surface)',
        'surface-strong': 'var(--color-surface-strong)'
      },
      backgroundImage: {
        'gradient-eco': 'var(--gradient-eco)',
        'brand-gradient': 'var(--brand-gradient)'
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        card: 'var(--shadow-card)',
        lifted: 'var(--shadow-lifted)'
      }
    }
  },
  plugins: []
};

export default config;

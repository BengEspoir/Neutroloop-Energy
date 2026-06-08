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
        'gray-strong': 'var(--color-gray-strong)'
      }
    }
  },
  plugins: []
};

export default config;

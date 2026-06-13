import js from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import tseslint from 'typescript-eslint';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    plugins: {
      '@next/next': nextPlugin
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules
    }
  },
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'apps/**/.next/**',
      'apps/**/next-env.d.ts',
      'dist/**',
      'build/**',
      'coverage/**'
    ]
  }
];

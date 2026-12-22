import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const browserFiles = [
  'src/**/*.ts',
  'src/**/*.tsx',
  'src/**/*.d.ts',
  'stories/**/*.ts',
  'tests/**/*.ts',
  'tests/**/*.tsx',
  '.storybook/**/*.ts',
];

const nodeFiles = [
  'scripts/**/*.mjs',
  'tests/**/*.mjs',
  'vite.config.ts',
  'vite.plugin.config.ts',
  'vitest.config.ts',
  'eslint.config.mjs',
];

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'storybook-static/**',
      'node_modules/**',
      'coverage/**',
      '**/*.css',
      '**/*.d.ts.map',
    ],
  },
  {
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    ...js.configs.recommended,
  },
  ...tseslint.configs.recommended,
  {
    files: browserFiles,
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        project: './tsconfig.eslint.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: nodeFiles,
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        project: './tsconfig.eslint.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts', '**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          // Custom JSX factory imports are consumed by the TypeScript JSX transform.
          varsIgnorePattern: '^h$',
        },
      ],
    },
  },
  {
    files: ['src/**/*.d.ts'],
    rules: {
      // The JSX global namespace and empty marker interfaces are required by custom JSX declarations.
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-namespace': 'off',
    },
  },
  {
    files: ['tests/consumer/**/*.tsx'],
    rules: {
      // A TypeScript JSX global augmentation intentionally uses the JSX namespace.
      '@typescript-eslint/no-namespace': 'off',
    },
  },
);

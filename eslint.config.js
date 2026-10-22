import js from '@eslint/js';
import globals from 'globals';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import prettierConfig from 'eslint-config-prettier';

export default [
  // Base recommended rules
  js.configs.recommended,

  // React + browser config
  {
    files: ['**/*.{js,jsx,cjs,mjs}'],
    languageOptions: {
      ecmaVersion: 2025,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2021,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      ...reactPlugin.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off',
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-redeclare': ['error', { builtinGlobals: false }],
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  // Test files config (Vitest globals)
  {
    files: [
      '**/*.{test,spec}.{js,jsx,mjs}',
      '**/__tests__/**/*.{js,jsx}',
      'src/test/**/*.{js,jsx}',
    ],
    languageOptions: {
      globals: {
        describe: 'readonly',
        it: 'readonly',
        test: 'readonly',
        expect: 'readonly',
        vi: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        global: 'writable',
      },
    },
  },

  // Server and scripts config (Node.js environment)
  {
    files: [
      '**/*.cjs',
      'server/**/*.{js,cjs,mjs}',
      'scripts/**/*.{js,cjs,mjs}',
      '.mcp/**/*.{js,cjs,mjs}',
      'docs/**/*.mjs',
      'experiments/**/*.mjs',
      'tests/**/*.mjs',
      '**/*.{test,spec}.{js,jsx,mjs}',
    ],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  // Ignore patterns
  {
    ignores: [
      'node_modules',
      'dist',
      'coverage',
      'build',
      'public',
      '.claude/worktrees',
      'docs/archive/**',
      'experiments/**/vendor/**',
      'src/revamp/**',
      'scripts/revamp/**',
      'docs/revamp/**',
      'docs/stills*/**',
      'docs/mockups/**',
      'docs/review-tool/**',
      'src/components/**/*.{js,jsx}',
      '!src/components/**/*.{test,spec}.{js,jsx}',
      'src/data/opening/placements.js',
      'src/data/**/*Places.js',
      'src/data/**/*Placement*.js',
      'src/game/scenes/**',
      'src/game/ui/**',
      'src/services/*Controls.jsx',
    ],
  },

  // Prettier config (MUST be last to disable conflicting rules)
  prettierConfig,
];

import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    // Each worker imports a large campaign. Keep shared machines responsive.
    maxWorkers: 2,
    setupFiles: ['./src/test/setup.js'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    include: ['src/**/*.{test,spec}.{js,jsx}', 'tests/**/*.{test,spec}.{js,jsx}', 'public/__tests__/**/*.{test,spec}.{js,jsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/test/**', 'src/data/**'],
      thresholds: {
        // Ratcheted to actual coverage (2026-03-19) — prevents regression
        statements: 24,
        branches: 73,
        functions: 39,
        lines: 24,
      },
    },
  },
});

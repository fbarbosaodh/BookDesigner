import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@bookdesigner/model': resolve(__dirname, 'packages/model/src/index.ts'),
      '@bookdesigner/layout': resolve(__dirname, 'packages/layout/src/index.ts'),
      '@bookdesigner/reference': resolve(__dirname, 'packages/reference/src/index.ts'),
      '@bookdesigner/editorial': resolve(__dirname, 'packages/editorial/src/index.ts'),
    },
  },
  test: {
    include: ['tests/**/*.test.ts'],
    passWithNoTests: false,
  },
});

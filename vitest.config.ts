import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: [
      'packages/**/src/**/*.test.ts',
      'apps/renderer/src/**/*.test.ts',
      'apps/desktop/**/*.test.ts',
    ],
  },
});

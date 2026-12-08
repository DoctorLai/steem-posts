import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.test.js'],
    environment: 'node',
    testTimeout: 30000,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json', 'json-summary'],
      reportOnFailure: true,
      include: ['src/**/*.js'],
      // Runs inside worker threads, which in-process coverage cannot observe;
      // its logic lives in render-pool.js (createChunkRenderer) and is covered.
      exclude: ['src/site/render-worker.js'],
      thresholds: {
        lines: 80,
        statements: 80,
        functions: 80,
        branches: 80,
      },
    },
  },
});

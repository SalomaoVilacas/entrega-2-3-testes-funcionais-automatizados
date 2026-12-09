import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.js'],
    coverage: {
      provider: 'v8',
      enabled: false,
      include: ['server/domain/**/*.cjs', 'server/services/**/*.cjs'],
      reportsDirectory: 'reports/coverage',
      reporter: ['text', 'html', 'json-summary'],
      thresholds: { lines: 70, functions: 70, branches: 70, statements: 70 },
    },
  },
});

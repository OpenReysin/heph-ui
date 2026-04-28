import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    unit: true,
    browser: {
      provider: 'playwright',
      headless: true,
    },
    coverage: {
      reporter: ['text', 'json', 'html'],
    },
  },
});
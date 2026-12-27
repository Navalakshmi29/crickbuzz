import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['tests/**/*.test.ts'],
    env: {
      NODE_ENV: 'test',
      STORAGE_MODE: 'memory',
      JWT_SECRET: 'test-jwt-secret-key-must-be-at-least-32-chars',
      AUTO_SIMULATE: 'false',
    },
  },
});

import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    allowOnly: false,
    css: { include: [/theme\.css/u] },
    expect: { requireAssertions: true },
    globals: true,
    projects: [
      {
        extends: true,
        test: {
          environment: 'happy-dom',
          exclude: ['src/**/*.a11y.test.tsx'],
          include: ['src/**/*.test.{ts,tsx}'],
          name: 'happy-dom',
        },
      },
      {
        extends: true,
        test: {
          environment: 'jsdom',
          include: ['src/**/*.a11y.test.tsx'],
          name: 'jsdom',
        },
      },
    ],
    setupFiles: ['./src/test-setup.ts'],
  },
})

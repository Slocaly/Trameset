import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    allowOnly: false,
    css: { include: [/theme\.css/u] },
    environment: 'happy-dom',
    expect: { requireAssertions: true },
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
})

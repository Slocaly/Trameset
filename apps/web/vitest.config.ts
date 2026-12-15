import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      allowOnly: false,
      environment: 'happy-dom',
      expect: { requireAssertions: true },
      globals: true,
      setupFiles: ['./src/test-setup.ts'],
    },
  }),
)

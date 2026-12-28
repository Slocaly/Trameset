import { defineConfig, lazyPlugins } from 'vite-plus'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { offlinePlugin } from './offline-plugin.ts'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: lazyPlugins(() => [
    tanstackRouter({ target: 'react' }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    offlinePlugin(),
  ]),
})

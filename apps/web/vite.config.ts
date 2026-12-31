import { defineConfig, lazyPlugins } from 'vite-plus'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { offlinePlugin } from './offline-plugin.ts'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

const productionBranch = 'main'
const builtBranch = process.env['WORKERS_CI_BRANCH']
const isPreview = builtBranch !== undefined && builtBranch !== productionBranch

export default defineConfig({
  define: { 'import.meta.env.VITE_IS_PREVIEW': JSON.stringify(isPreview) },
  devtools: {
    apply: 'serve',
    embeddedVisibility: 'hidden',
  },
  plugins: lazyPlugins(() => [
    tanstackRouter({ target: 'react' }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    offlinePlugin(),
  ]),
})

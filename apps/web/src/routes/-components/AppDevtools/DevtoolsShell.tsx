import type { JSX } from 'react'
import { SeedPanel } from './SeedPanel.tsx'
import { Suspense } from 'react'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { TramesetMark } from './TramesetMark.tsx'
import { ViteDevtools } from './ViteDevtools.tsx'

const seedPlugin = {
  defaultOpen: true,
  name: 'Trameset',
  render: (
    <Suspense>
      <SeedPanel />
    </Suspense>
  ),
}
const config = { customTrigger: <TramesetMark />, position: 'middle-left' } as const
const vitePlugin = { name: 'Vite', render: <ViteDevtools /> }
const plugins = import.meta.env.DEV ? [seedPlugin, vitePlugin] : [seedPlugin]

export function DevtoolsShell(): JSX.Element {
  return <TanStackDevtools config={config} plugins={plugins} />
}

import type { JSX } from 'react'
import { SeedPanel } from './SeedPanel.tsx'
import { Suspense } from 'react'
import { TanStackDevtools } from '@tanstack/react-devtools'

export function DevtoolsShell(): JSX.Element {
  return (
    <TanStackDevtools
      config={{ position: 'middle-right' }}
      plugins={[
        {
          name: 'Trameset',
          render: (
            <Suspense>
              <SeedPanel />
            </Suspense>
          ),
        },
      ]}
    />
  )
}

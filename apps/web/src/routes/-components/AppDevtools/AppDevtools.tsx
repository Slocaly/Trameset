import { Suspense, lazy } from 'react'
import type { JSX } from 'react'

const DevtoolsShell =
  import.meta.env.DEV || import.meta.env.VITE_IS_PREVIEW
    ? lazy(async () => {
        const shell = await import('./DevtoolsShell.tsx')
        return { default: shell.DevtoolsShell }
      })
    : undefined

export function AppDevtools(): JSX.Element | undefined {
  return (
    DevtoolsShell && (
      <Suspense>
        <DevtoolsShell />
      </Suspense>
    )
  )
}

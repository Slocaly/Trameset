import type { JSX } from 'react'

export function ViteDevtools(): JSX.Element {
  return <iframe className="h-full w-full border-0" src="/__devtools/" title="Vite DevTools" />
}

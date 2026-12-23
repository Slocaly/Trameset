import type { JSX } from 'react'
import { RouterProvider } from '@tanstack/react-router'
import type { router } from './router.ts'

export function App({ router: appRouter }: { readonly router: typeof router }): JSX.Element {
  return <RouterProvider router={appRouter} />
}

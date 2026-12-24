import { Outlet, createRootRoute } from '@tanstack/react-router'
import type { JSX } from 'react'
import { Sidebar } from '#src/components/Sidebar/Sidebar.tsx'

function RootLayout(): JSX.Element {
  return (
    <div className="flex h-screen bg-canvas text-fg">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}

export const Route = createRootRoute({ component: RootLayout })

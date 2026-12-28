import { Outlet, createRootRoute, useMatch } from '@tanstack/react-router'
import { BottomNavigation } from '#src/routes/-components/BottomNavigation/BottomNavigation.tsx'
import type { JSX } from 'react'
import { Sidebar } from '#src/routes/-components/Sidebar/Sidebar.tsx'

function RootLayout(): JSX.Element {
  const interview = useMatch({ from: '/interviews/$interviewId/', shouldThrow: false })

  if (interview) {
    return (
      <main className="h-dvh bg-canvas text-fg">
        <Outlet />
      </main>
    )
  }

  return (
    <div className="flex h-screen bg-canvas text-fg">
      <div className="hidden h-full md:block">
        <Sidebar />
      </div>
      <main className="flex-1 overflow-auto p-4 pb-24 md:p-8">
        <Outlet />
      </main>
      <div className="fixed inset-x-0 bottom-0 pb-2 md:hidden">
        <BottomNavigation />
      </div>
    </div>
  )
}

export const Route = createRootRoute({ component: RootLayout })

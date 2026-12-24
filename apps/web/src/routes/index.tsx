import { Navigate, createFileRoute } from '@tanstack/react-router'
import type { JSX } from 'react'

function HomeRedirect(): JSX.Element {
  return <Navigate replace to="/interviews" />
}

export const Route = createFileRoute('/')({ component: HomeRedirect })

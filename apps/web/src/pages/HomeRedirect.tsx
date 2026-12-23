import type { JSX } from 'react'
import { Navigate } from '@tanstack/react-router'

export function HomeRedirect(): JSX.Element {
  return <Navigate replace to="/interviews" />
}

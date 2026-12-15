import type { ReactNode } from 'react'
import { useEffect } from 'react'

interface ThemeProviderProps {
  readonly children: ReactNode
  readonly theme: string
}

export function ThemeProvider({ children, theme }: ThemeProviderProps): ReactNode {
  useEffect(() => {
    Object.assign(document.documentElement.dataset, { theme })
  }, [theme])

  return children
}

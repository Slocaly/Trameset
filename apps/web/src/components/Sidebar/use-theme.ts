import { useCallback, useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'

const storageKey = 'theme'

function readTheme(): Theme {
  const stored = localStorage.getItem(storageKey)

  if (stored === 'dark' || stored === 'light') {
    return stored
  }

  return globalThis.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset['theme'] = theme
}

const listeners = new Set<() => void>()

applyTheme(readTheme())

function subscribe(listener: () => void): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): Theme {
  return document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light'
}

export function useTheme(): { readonly setTheme: (theme: Theme) => void; readonly theme: Theme } {
  const theme = useSyncExternalStore(subscribe, getSnapshot)

  const setTheme = useCallback((next: Theme) => {
    localStorage.setItem(storageKey, next)
    applyTheme(next)
    for (const listener of listeners) {
      listener()
    }
  }, [])

  return { setTheme, theme }
}

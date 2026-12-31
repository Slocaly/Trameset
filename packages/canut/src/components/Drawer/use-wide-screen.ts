import { useSyncExternalStore } from 'react'

const WIDE_SCREEN = '(min-width: 48rem)'

function subscribe(onChange: () => void): () => void {
  const list = matchMedia(WIDE_SCREEN)
  list.addEventListener('change', onChange)

  return (): void => {
    list.removeEventListener('change', onChange)
  }
}

function isWide(): boolean {
  return matchMedia(WIDE_SCREEN).matches
}

function useWideScreen(): boolean {
  return useSyncExternalStore(subscribe, isWide)
}

export { useWideScreen }

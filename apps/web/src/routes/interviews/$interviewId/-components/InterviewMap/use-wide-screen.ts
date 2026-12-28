import { useSyncExternalStore } from 'react'

const WIDE_SCREEN_QUERY = '(min-width: 48rem)'

function subscribe(onChange: () => void): () => void {
  const media = matchMedia(WIDE_SCREEN_QUERY)
  media.addEventListener('change', onChange)

  return (): void => {
    media.removeEventListener('change', onChange)
  }
}

function isWideScreen(): boolean {
  return matchMedia(WIDE_SCREEN_QUERY).matches
}

function useWideScreen(): boolean {
  return useSyncExternalStore(subscribe, isWideScreen)
}

export { useWideScreen }

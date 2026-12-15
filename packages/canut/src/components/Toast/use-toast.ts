import { Toast as BaseToast } from '@base-ui/react/toast'
import { useCallback } from 'react'

export interface ToastOptions {
  readonly description?: string | undefined
  readonly title: string
  readonly variant?: 'danger' | 'default' | 'success' | undefined
}

export function useToast(): {
  readonly close: (id?: string) => void
  readonly show: (options: ToastOptions) => string
} {
  const { add, close } = BaseToast.useToastManager()

  const show = useCallback(
    ({ description, title, variant }: ToastOptions) => add({ description, title, type: variant }),
    [add],
  )

  return { close, show }
}

import type { ReactElement, ReactNode } from 'react'
import { Toast as BaseToast } from '@base-ui/react/toast'
import { ToastViewport } from './ToastViewport.tsx'

export interface ToastProviderProps {
  readonly children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps): ReactElement {
  return (
    <BaseToast.Provider>
      {children}
      <BaseToast.Portal>
        <ToastViewport />
      </BaseToast.Portal>
    </BaseToast.Provider>
  )
}

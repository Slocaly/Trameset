import {
  toastDescriptionStyles,
  toastStyles,
  toastTitleStyles,
  toastViewportStyles,
} from './Toast.styles.ts'
import { Toast as BaseToast } from '@base-ui/react/toast'
import type { ReactElement } from 'react'
import { ToastClose } from './ToastClose.tsx'

export function ToastViewport(): ReactElement {
  const { toasts } = BaseToast.useToastManager()

  return (
    <BaseToast.Viewport className={toastViewportStyles}>
      {toasts.map((toast) => (
        <BaseToast.Root
          className={toastStyles({
            variant: toast.type === 'success' || toast.type === 'danger' ? toast.type : 'default',
          })}
          key={toast.id}
          toast={toast}
        >
          <BaseToast.Title className={toastTitleStyles} />
          <BaseToast.Description className={toastDescriptionStyles} />
          <ToastClose />
        </BaseToast.Root>
      ))}
    </BaseToast.Viewport>
  )
}

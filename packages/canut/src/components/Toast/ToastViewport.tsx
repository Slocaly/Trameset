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

  const items = toasts.map((toast) => (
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
  ))

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className={toastViewportStyles}>{items}</BaseToast.Viewport>
    </BaseToast.Portal>
  )
}

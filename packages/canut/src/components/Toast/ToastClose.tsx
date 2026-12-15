import { toastCloseIconStyles, toastCloseStyles } from './Toast.styles.ts'
import { Toast as BaseToast } from '@base-ui/react/toast'
import type { ReactElement } from 'react'

export function ToastClose(): ReactElement {
  return (
    <BaseToast.Close aria-label="Close notification" className={toastCloseStyles}>
      <svg aria-hidden="true" className={toastCloseIconStyles} viewBox="0 0 16 16">
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
    </BaseToast.Close>
  )
}

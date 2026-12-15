import { dialogCloseIconStyles, dialogCloseStyles } from './DialogClose.styles.ts'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { ReactElement } from 'react'

export function DialogClose(): ReactElement {
  return (
    <BaseDialog.Close aria-label="Close" className={dialogCloseStyles}>
      <svg aria-hidden="true" className={dialogCloseIconStyles} viewBox="0 0 16 16">
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
    </BaseDialog.Close>
  )
}

import type { ReactElement, ReactNode } from 'react'
import {
  dialogBackdropStyles,
  dialogContentStyles,
  dialogDescriptionStyles,
  dialogPopupStyles,
  dialogTitleStyles,
} from './DialogPopup.styles.ts'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { DialogClose } from './DialogClose.tsx'

interface DialogPopupProps {
  readonly children: ReactNode
  readonly description?: string | undefined
  readonly title: string
}

export function DialogPopup({ children, description, title }: DialogPopupProps): ReactElement {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={dialogBackdropStyles} />
      <BaseDialog.Popup className={dialogPopupStyles}>
        <BaseDialog.Title className={dialogTitleStyles}>{title}</BaseDialog.Title>
        {description !== undefined && (
          <BaseDialog.Description className={dialogDescriptionStyles}>
            {description}
          </BaseDialog.Description>
        )}
        <div className={dialogContentStyles}>{children}</div>
        <DialogClose />
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  )
}

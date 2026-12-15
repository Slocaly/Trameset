import type { ReactElement, ReactNode } from 'react'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { DialogPopup } from './DialogPopup.tsx'

export interface DialogProps {
  readonly children: ReactNode
  readonly defaultOpen?: boolean | undefined
  readonly description?: string | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly open?: boolean | undefined
  readonly title: string
  readonly trigger?: ReactElement | undefined
}

export function Dialog({
  children,
  description,
  title,
  trigger,
  ...props
}: DialogProps): ReactElement {
  return (
    <BaseDialog.Root {...props}>
      {trigger !== undefined && <BaseDialog.Trigger render={trigger} />}
      <DialogPopup description={description} title={title}>
        {children}
      </DialogPopup>
    </BaseDialog.Root>
  )
}

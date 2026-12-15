import type { ReactElement, ReactNode } from 'react'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { PopoverPopup } from './PopoverPopup.tsx'

export interface PopoverProps {
  readonly children: ReactNode
  readonly defaultOpen?: boolean | undefined
  readonly description?: string | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly open?: boolean | undefined
  readonly title: string
  readonly trigger: ReactElement
}

export function Popover({
  children,
  description,
  title,
  trigger,
  ...props
}: PopoverProps): ReactElement {
  return (
    <BasePopover.Root {...props}>
      <BasePopover.Trigger render={trigger} />
      <PopoverPopup description={description} title={title}>
        {children}
      </PopoverPopup>
    </BasePopover.Root>
  )
}

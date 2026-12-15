import type { ReactElement, ReactNode } from 'react'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { PopoverSurface } from './PopoverSurface.tsx'
import { popoverPositionerStyles } from './PopoverPopup.styles.ts'

interface PopoverPopupProps {
  readonly children: ReactNode
  readonly description?: string | undefined
  readonly title: string
}

export function PopoverPopup({ children, description, title }: PopoverPopupProps): ReactElement {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner className={popoverPositionerStyles} sideOffset={8}>
        <PopoverSurface description={description} title={title}>
          {children}
        </PopoverSurface>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

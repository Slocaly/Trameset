import type { ReactElement, ReactNode } from 'react'
import {
  popoverContentStyles,
  popoverDescriptionStyles,
  popoverSurfaceStyles,
  popoverTitleStyles,
} from './PopoverSurface.styles.ts'
import { Popover as BasePopover } from '@base-ui/react/popover'

interface PopoverSurfaceProps {
  readonly children: ReactNode
  readonly description?: string | undefined
  readonly title: string
}

export function PopoverSurface({
  children,
  description,
  title,
}: PopoverSurfaceProps): ReactElement {
  return (
    <BasePopover.Popup className={popoverSurfaceStyles}>
      <BasePopover.Title className={popoverTitleStyles}>{title}</BasePopover.Title>
      {description !== undefined && (
        <BasePopover.Description className={popoverDescriptionStyles}>
          {description}
        </BasePopover.Description>
      )}
      <div className={popoverContentStyles}>{children}</div>
    </BasePopover.Popup>
  )
}

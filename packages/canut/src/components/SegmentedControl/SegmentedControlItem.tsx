import type { ReactElement, ReactNode } from 'react'
import {
  segmentedControlIconStyles,
  segmentedControlItemStyles,
} from './SegmentedControlItem.styles.ts'
import { Toggle as BaseToggle } from '@base-ui/react/toggle'

export interface SegmentedControlItemProps {
  readonly children: string
  readonly disabled?: boolean | undefined
  readonly icon?: ReactNode
  readonly value: string
}

export function SegmentedControlItem({
  children,
  disabled,
  icon,
  value,
}: SegmentedControlItemProps): ReactElement {
  return (
    <BaseToggle className={segmentedControlItemStyles} disabled={disabled} value={value}>
      {icon === undefined ? undefined : (
        <span aria-hidden="true" className={segmentedControlIconStyles}>
          {icon}
        </span>
      )}
      {children}
    </BaseToggle>
  )
}

import type { ReactElement, ReactNode } from 'react'
import {
  segmentedControlIconStyles,
  segmentedControlItemStyles,
} from './SegmentedControlItem.styles.ts'
import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import type { VariantProps } from 'class-variance-authority'

export type SegmentedControlItemProps = VariantProps<typeof segmentedControlItemStyles> & {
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
  variant,
}: SegmentedControlItemProps): ReactElement {
  return (
    <BaseToggle
      className={segmentedControlItemStyles({ variant })}
      disabled={disabled}
      value={value}
    >
      {icon === undefined ? undefined : (
        <span aria-hidden="true" className={segmentedControlIconStyles}>
          {icon}
        </span>
      )}
      {children}
    </BaseToggle>
  )
}

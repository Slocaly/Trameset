import { scaleDotStyles, scaleItemStyles } from './ScaleItem.styles.ts'
import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import type { ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'

export interface ScaleItemProps {
  readonly children: string
  readonly disabled?: boolean | undefined
  readonly value: string
  readonly variant: NonNullable<VariantProps<typeof scaleDotStyles>['variant']>
}

export function ScaleItem({ children, disabled, value, variant }: ScaleItemProps): ReactElement {
  return (
    <BaseToggle className={scaleItemStyles({ variant })} disabled={disabled} value={value}>
      <span aria-hidden="true" className={scaleDotStyles({ variant })} />
      {children}
    </BaseToggle>
  )
}

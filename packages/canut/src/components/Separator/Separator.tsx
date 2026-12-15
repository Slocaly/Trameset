import { Separator as BaseSeparator } from '@base-ui/react/separator'
import type { ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { separatorStyles } from './Separator.styles.ts'

export type SeparatorProps = Omit<
  BaseSeparator.Props,
  'className' | 'orientation' | 'render' | 'style'
> &
  VariantProps<typeof separatorStyles>

export function Separator({ orientation, ...props }: SeparatorProps): ReactElement {
  return (
    <BaseSeparator
      {...props}
      className={separatorStyles({ orientation })}
      orientation={orientation ?? 'horizontal'}
    />
  )
}

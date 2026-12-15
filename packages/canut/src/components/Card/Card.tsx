import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { cardStyles } from './Card.styles.ts'

export type CardProps = Omit<ComponentPropsWithoutRef<'div'>, 'className' | 'style'> &
  VariantProps<typeof cardStyles>

export function Card({ variant, ...props }: CardProps): ReactElement {
  return <div {...props} className={cardStyles({ variant })} />
}

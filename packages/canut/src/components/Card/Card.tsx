import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { cardStyles } from './Card.styles.ts'
import { useRender } from '@base-ui/react/use-render'

export type CardProps = Omit<ComponentPropsWithoutRef<'div'>, 'className' | 'style'> &
  VariantProps<typeof cardStyles> & { readonly as?: ReactElement | undefined }

export function Card({ as, variant, ...props }: CardProps): ReactElement {
  return useRender({
    defaultTagName: 'div',
    props: { ...props, className: cardStyles({ variant }) },
    render: as,
  })
}

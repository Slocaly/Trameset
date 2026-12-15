import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { cardTitleStyles } from './CardTitle.styles.ts'

const HEADINGS = { h2: 'h2', h3: 'h3', h4: 'h4' } as const

export type CardTitleProps = Omit<ComponentPropsWithoutRef<'h3'>, 'className' | 'style'> & {
  readonly level: 'h2' | 'h3' | 'h4'
}

export function CardTitle({ level, ...props }: CardTitleProps): ReactElement {
  const Heading = HEADINGS[level]

  return <Heading {...props} className={cardTitleStyles} />
}

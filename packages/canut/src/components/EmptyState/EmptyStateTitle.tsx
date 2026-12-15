import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { emptyStateTitleStyles } from './EmptyStateTitle.styles.ts'

const HEADINGS = { h2: 'h2', h3: 'h3', h4: 'h4' } as const

export type EmptyStateTitleProps = Omit<ComponentPropsWithoutRef<'h3'>, 'className' | 'style'> & {
  readonly level: 'h2' | 'h3' | 'h4'
}

export function EmptyStateTitle({ level, ...props }: EmptyStateTitleProps): ReactElement {
  const Heading = HEADINGS[level]

  return <Heading {...props} className={emptyStateTitleStyles} />
}

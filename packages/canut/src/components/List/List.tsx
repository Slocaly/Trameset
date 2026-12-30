import type { ReactElement, ReactNode } from 'react'
import { listStyles } from './List.styles.ts'

export interface ListProps {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function List({ 'aria-label': ariaLabel, children }: ListProps): ReactElement {
  return (
    <ul aria-label={ariaLabel} className={listStyles}>
      {children}
    </ul>
  )
}

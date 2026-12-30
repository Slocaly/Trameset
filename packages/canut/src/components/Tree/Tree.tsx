import type { ReactElement, ReactNode } from 'react'
import { treeStyles } from './Tree.styles.ts'

export interface TreeProps {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function Tree({ 'aria-label': ariaLabel, children }: TreeProps): ReactElement {
  return (
    <ul aria-label={ariaLabel} className={treeStyles}>
      {children}
    </ul>
  )
}

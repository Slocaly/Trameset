import type { ReactElement, ReactNode } from 'react'
import { chipListStyles } from './ChipList.styles.ts'

export interface ChipListProps {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function ChipList({ 'aria-label': ariaLabel, children }: ChipListProps): ReactElement {
  return (
    <ul aria-label={ariaLabel} className={chipListStyles}>
      {children}
    </ul>
  )
}

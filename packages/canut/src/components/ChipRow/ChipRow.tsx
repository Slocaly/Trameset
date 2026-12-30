import type { ReactElement, ReactNode } from 'react'
import { chipRowStyles } from './ChipRow.styles.ts'

export interface ChipRowProps {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function ChipRow({ 'aria-label': ariaLabel, children }: ChipRowProps): ReactElement {
  return (
    <ul aria-label={ariaLabel} className={chipRowStyles}>
      {children}
    </ul>
  )
}

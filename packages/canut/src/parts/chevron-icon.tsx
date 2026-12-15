import type { ReactElement } from 'react'
import { chevronIconStyles } from './chevron-icon.styles.ts'

export function ChevronIcon(): ReactElement {
  return (
    <svg aria-hidden="true" className={chevronIconStyles} viewBox="0 0 16 16">
      <path d="M4 6l4 4 4-4" />
    </svg>
  )
}

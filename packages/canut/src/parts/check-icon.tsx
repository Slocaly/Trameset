import type { ReactElement } from 'react'
import { checkIconStyles } from './check-icon.styles.ts'

export function CheckIcon(): ReactElement {
  return (
    <svg aria-hidden="true" className={checkIconStyles} viewBox="0 0 16 16">
      <path d="M3 8.5l3.5 3.5L13 5" />
    </svg>
  )
}

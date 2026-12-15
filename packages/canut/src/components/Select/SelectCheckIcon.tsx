import type { ReactElement } from 'react'
import { selectCheckIconStyles } from './SelectCheckIcon.styles.ts'

export function SelectCheckIcon(): ReactElement {
  return (
    <svg aria-hidden="true" className={selectCheckIconStyles} viewBox="0 0 16 16">
      <path d="M3 8.5l3.5 3.5L13 5" />
    </svg>
  )
}

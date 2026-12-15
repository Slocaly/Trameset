import type { ReactElement } from 'react'
import { selectChevronIconStyles } from './SelectChevronIcon.styles.ts'

export function SelectChevronIcon(): ReactElement {
  return (
    <svg aria-hidden="true" className={selectChevronIconStyles} viewBox="0 0 16 16">
      <path d="M4 6l4 4 4-4" />
    </svg>
  )
}

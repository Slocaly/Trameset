import { checkMarkStyles, checkboxIconStyles, dashStyles } from './checkbox-icon.styles.ts'
import type { ReactElement } from 'react'

export function CheckboxIcon(): ReactElement {
  return (
    <svg aria-hidden="true" className={checkboxIconStyles} viewBox="0 0 16 16">
      <path className={checkMarkStyles} d="M3 8.5l3.5 3.5L13 5" />
      <path className={dashStyles} d="M4 8h8" />
    </svg>
  )
}

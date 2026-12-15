import { spinnerIconStyles, spinnerStyles } from './Spinner.styles.ts'
import type { ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'

export type SpinnerProps = VariantProps<typeof spinnerStyles> & {
  readonly 'aria-label': string
}

export function Spinner({ 'aria-label': ariaLabel, size }: SpinnerProps): ReactElement {
  return (
    <output aria-label={ariaLabel} className={spinnerStyles({ size })}>
      <svg aria-hidden="true" className={spinnerIconStyles} viewBox="0 0 24 24">
        <circle cx="12" cy="12" opacity="0.25" r="9" />
        <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
      </svg>
    </output>
  )
}

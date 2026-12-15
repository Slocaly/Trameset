import { progressIndicatorStyles, progressStyles, progressTrackStyles } from './Progress.styles.ts'
import { Progress as BaseProgress } from '@base-ui/react/progress'
import type { ReactElement } from 'react'

export interface ProgressProps {
  readonly 'aria-label': string
  readonly max?: number | undefined
  readonly value?: number | undefined
}

export function Progress({ 'aria-label': ariaLabel, max, value }: ProgressProps): ReactElement {
  return (
    <BaseProgress.Root
      aria-label={ariaLabel}
      className={progressStyles}
      max={max}
      value={value ?? null}
    >
      <BaseProgress.Track className={progressTrackStyles}>
        <BaseProgress.Indicator className={progressIndicatorStyles} />
      </BaseProgress.Track>
    </BaseProgress.Root>
  )
}

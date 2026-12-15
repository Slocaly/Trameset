import type { ReactElement } from 'react'
import { Spinner } from '@trameset/canut/spinner'
import { loadingStateStyles } from './LoadingState.styles.ts'

export interface LoadingStateProps {
  readonly children: string
}

export function LoadingState({ children }: LoadingStateProps): ReactElement {
  return (
    <div className={loadingStateStyles}>
      <Spinner aria-label={children} size="lg" />
      <span aria-hidden="true">{children}</span>
    </div>
  )
}

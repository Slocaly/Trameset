import type { ReactElement, ReactNode } from 'react'
import { breadcrumbListStyles, breadcrumbStyles } from './Breadcrumb.styles.ts'

export interface BreadcrumbProps {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function Breadcrumb({ 'aria-label': ariaLabel, children }: BreadcrumbProps): ReactElement {
  return (
    <nav aria-label={ariaLabel} className={breadcrumbStyles}>
      <ol className={breadcrumbListStyles}>{children}</ol>
    </nav>
  )
}

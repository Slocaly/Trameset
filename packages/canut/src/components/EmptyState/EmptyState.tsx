import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { emptyStateStyles } from './EmptyState.styles.ts'

export type EmptyStateProps = Omit<ComponentPropsWithoutRef<'div'>, 'className' | 'style'>

export function EmptyState(props: EmptyStateProps): ReactElement {
  return <div {...props} className={emptyStateStyles} />
}

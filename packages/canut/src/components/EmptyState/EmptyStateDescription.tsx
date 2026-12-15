import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { emptyStateDescriptionStyles } from './EmptyStateDescription.styles.ts'

export type EmptyStateDescriptionProps = Omit<ComponentPropsWithoutRef<'p'>, 'className' | 'style'>

export function EmptyStateDescription(props: EmptyStateDescriptionProps): ReactElement {
  return <p {...props} className={emptyStateDescriptionStyles} />
}

import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { cardDescriptionStyles } from './CardDescription.styles.ts'

export type CardDescriptionProps = Omit<ComponentPropsWithoutRef<'p'>, 'className' | 'style'>

export function CardDescription(props: CardDescriptionProps): ReactElement {
  return <p {...props} className={cardDescriptionStyles} />
}

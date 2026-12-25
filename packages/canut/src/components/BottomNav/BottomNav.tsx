import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { bottomNavStyles } from './BottomNav.styles.ts'

export type BottomNavProps = Omit<ComponentPropsWithoutRef<'nav'>, 'className' | 'style'> & {
  readonly 'aria-label': string
}

export function BottomNav(props: BottomNavProps): ReactElement {
  return <nav {...props} className={bottomNavStyles} />
}

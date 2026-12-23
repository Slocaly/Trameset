import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { sidebarStyles } from './Sidebar.styles.ts'

export type SidebarProps = Omit<ComponentPropsWithoutRef<'nav'>, 'className' | 'style'> & {
  readonly 'aria-label': string
}

export function Sidebar(props: SidebarProps): ReactElement {
  return <nav {...props} className={sidebarStyles} />
}

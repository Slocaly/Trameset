import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { sidebarFooterStyles } from './SidebarFooter.styles.ts'

export type SidebarFooterProps = Omit<ComponentPropsWithoutRef<'div'>, 'className' | 'style'>

export function SidebarFooter(props: SidebarFooterProps): ReactElement {
  return <div {...props} className={sidebarFooterStyles} />
}

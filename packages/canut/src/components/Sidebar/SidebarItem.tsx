import type { AnchorHTMLAttributes, HTMLAttributes, ReactElement } from 'react'
import { sidebarItemStyles } from './SidebarItem.styles.ts'
import { useRender } from '@base-ui/react/use-render'

type SidebarItemAsAnchorProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'className' | 'style'
> & {
  as?: undefined
}

type SidebarItemAsElementProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> & {
  as: ReactElement
}

export type SidebarItemProps = SidebarItemAsAnchorProps | SidebarItemAsElementProps

export function SidebarItem({ as, ...props }: SidebarItemProps): ReactElement {
  return useRender({
    defaultTagName: 'a',
    props: { ...props, className: sidebarItemStyles },
    render: as,
  })
}

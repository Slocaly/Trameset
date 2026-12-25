import type { AnchorHTMLAttributes, HTMLAttributes, ReactElement } from 'react'
import { bottomNavItemStyles } from './BottomNavItem.styles.ts'
import { useRender } from '@base-ui/react/use-render'

type BottomNavItemAsAnchorProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'className' | 'style'
> & {
  as?: undefined
}

type BottomNavItemAsElementProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> & {
  as: ReactElement
}

export type BottomNavItemProps = BottomNavItemAsAnchorProps | BottomNavItemAsElementProps

export function BottomNavItem({ as, ...props }: BottomNavItemProps): ReactElement {
  return useRender({
    defaultTagName: 'a',
    props: { ...props, className: bottomNavItemStyles },
    render: as,
  })
}

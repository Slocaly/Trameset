import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { menuItemStyles } from './MenuItem.styles.ts'

export type MenuItemProps = Omit<
  BaseMenu.Item.Props,
  'className' | 'nativeButton' | 'render' | 'style'
> &
  VariantProps<typeof menuItemStyles>

export function MenuItem({ variant, ...props }: MenuItemProps): ReactElement {
  return <BaseMenu.Item {...props} className={menuItemStyles({ variant })} />
}

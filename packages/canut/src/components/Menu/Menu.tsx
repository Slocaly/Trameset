import type { ReactElement, ReactNode } from 'react'
import { menuPopupStyles, menuPositionerStyles } from './Menu.styles.ts'
import { Menu as BaseMenu } from '@base-ui/react/menu'

export interface MenuProps {
  readonly children: ReactNode
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly open?: boolean | undefined
  readonly trigger: ReactElement
}

export function Menu({ children, trigger, ...props }: MenuProps): ReactElement {
  const popup = (
    <BaseMenu.Portal>
      <BaseMenu.Positioner align="start" className={menuPositionerStyles} sideOffset={4}>
        <BaseMenu.Popup className={menuPopupStyles}>{children}</BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )

  return (
    <BaseMenu.Root {...props}>
      <BaseMenu.Trigger render={trigger} />
      {popup}
    </BaseMenu.Root>
  )
}

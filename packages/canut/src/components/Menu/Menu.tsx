import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { MenuAction } from './MenuItem.tsx'
import { MenuPopup } from './MenuPopup.tsx'
import type { ReactElement } from 'react'

export interface MenuProps {
  readonly actions: readonly MenuAction[]
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly open?: boolean | undefined
  readonly trigger: ReactElement
}

export function Menu({ actions, trigger, ...props }: MenuProps): ReactElement {
  return (
    <BaseMenu.Root {...props}>
      <BaseMenu.Trigger render={trigger} />
      <MenuPopup actions={actions} />
    </BaseMenu.Root>
  )
}

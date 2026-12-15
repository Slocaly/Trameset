import type { ReactElement, ReactNode } from 'react'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { MenuPopup } from './MenuPopup.tsx'

export interface MenuProps {
  readonly children: ReactNode
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly open?: boolean | undefined
  readonly trigger: ReactElement
}

export function Menu({ children, trigger, ...props }: MenuProps): ReactElement {
  return (
    <BaseMenu.Root {...props}>
      <BaseMenu.Trigger render={trigger} />
      <MenuPopup>{children}</MenuPopup>
    </BaseMenu.Root>
  )
}

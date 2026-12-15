import type { ReactElement, ReactNode } from 'react'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { MenuSurface } from './MenuSurface.tsx'
import { menuPositionerStyles } from './MenuPopup.styles.ts'

interface MenuPopupProps {
  readonly children: ReactNode
}

export function MenuPopup({ children }: MenuPopupProps): ReactElement {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner align="start" className={menuPositionerStyles} sideOffset={4}>
        <MenuSurface>{children}</MenuSurface>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

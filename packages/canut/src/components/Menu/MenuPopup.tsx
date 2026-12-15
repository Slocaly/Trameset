import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { MenuAction } from './MenuItem.tsx'
import { MenuSurface } from './MenuSurface.tsx'
import type { ReactElement } from 'react'
import { menuPositionerStyles } from './MenuPopup.styles.ts'

interface MenuPopupProps {
  readonly actions: readonly MenuAction[]
}

export function MenuPopup({ actions }: MenuPopupProps): ReactElement {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner align="start" className={menuPositionerStyles} sideOffset={4}>
        <MenuSurface actions={actions} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

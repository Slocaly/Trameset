import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { MenuAction } from './MenuItem.tsx'
import { MenuItem } from './MenuItem.tsx'
import type { ReactElement } from 'react'
import { menuSurfaceStyles } from './MenuSurface.styles.ts'

interface MenuSurfaceProps {
  readonly actions: readonly MenuAction[]
}

export function MenuSurface({ actions }: MenuSurfaceProps): ReactElement {
  return (
    <BaseMenu.Popup className={menuSurfaceStyles}>
      {actions.map((action) => (
        <MenuItem action={action} key={action.label} />
      ))}
    </BaseMenu.Popup>
  )
}

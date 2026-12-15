import type { ReactElement, ReactNode } from 'react'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { menuSurfaceStyles } from './MenuSurface.styles.ts'

interface MenuSurfaceProps {
  readonly children: ReactNode
}

export function MenuSurface({ children }: MenuSurfaceProps): ReactElement {
  return <BaseMenu.Popup className={menuSurfaceStyles}>{children}</BaseMenu.Popup>
}

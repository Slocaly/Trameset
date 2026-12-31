import type { ReactElement, ReactNode } from 'react'
import { drawerContentStyles, drawerPanelStyles, drawerTitleStyles } from './DrawerPanel.styles.ts'
import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { DrawerClose } from './DrawerClose.tsx'

interface DrawerPanelProps {
  readonly children: ReactNode
  readonly title: string
}

function DrawerPanel({ children, title }: DrawerPanelProps): ReactElement {
  return (
    <BaseDrawer.Popup className={drawerPanelStyles}>
      <BaseDrawer.Title className={drawerTitleStyles}>{title}</BaseDrawer.Title>
      <BaseDrawer.Content className={drawerContentStyles}>{children}</BaseDrawer.Content>
      <DrawerClose />
    </BaseDrawer.Popup>
  )
}

export { DrawerPanel }

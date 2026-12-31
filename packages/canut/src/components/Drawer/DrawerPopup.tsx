import type { ReactElement, ReactNode } from 'react'
import { drawerBackdropStyles, drawerViewportStyles } from './DrawerPopup.styles.ts'
import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { DrawerPanel } from './DrawerPanel.tsx'

interface DrawerPopupProps {
  readonly children: ReactNode
  readonly title: string
}

function DrawerPopup({ children, title }: DrawerPopupProps): ReactElement {
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className={drawerBackdropStyles} />
      <BaseDrawer.Viewport className={drawerViewportStyles}>
        <DrawerPanel title={title}>{children}</DrawerPanel>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  )
}

export { DrawerPopup }

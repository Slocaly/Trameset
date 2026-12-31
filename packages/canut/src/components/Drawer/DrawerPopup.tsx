import type { ReactElement, ReactNode } from 'react'
import { drawerBackdropStyles, drawerViewportStyles } from './DrawerPopup.styles.ts'
import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { DrawerPanel } from './DrawerPanel.tsx'

interface DrawerPopupProps {
  readonly children: ReactNode
  readonly side: 'left' | 'right'
  readonly title: string
}

function DrawerPopup({ children, side, title }: DrawerPopupProps): ReactElement {
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className={drawerBackdropStyles} />
      <BaseDrawer.Viewport className={drawerViewportStyles({ side })}>
        <DrawerPanel side={side} title={title}>
          {children}
        </DrawerPanel>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  )
}

export { DrawerPopup }

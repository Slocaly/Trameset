import { drawerCloseIconStyles, drawerCloseStyles } from './DrawerClose.styles.ts'
import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import type { ReactElement } from 'react'

const CROSS_PATH = <path d="M4 4l8 8M12 4l-8 8" />

function DrawerClose(): ReactElement {
  const cross = (
    <svg aria-hidden="true" className={drawerCloseIconStyles} viewBox="0 0 16 16">
      {CROSS_PATH}
    </svg>
  )

  return (
    <BaseDrawer.Close aria-label="Close" className={drawerCloseStyles}>
      {cross}
    </BaseDrawer.Close>
  )
}

export { DrawerClose }

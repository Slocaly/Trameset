import type { ReactElement, ReactNode } from 'react'
import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { DrawerPopup } from './DrawerPopup.tsx'

interface DrawerProps {
  readonly children: ReactNode
  readonly onOpenChange: (open: boolean) => void
  readonly open: boolean
  readonly title: string
  readonly trigger?: ReactElement | undefined
}

function Drawer({ children, onOpenChange, open, title, trigger }: DrawerProps): ReactElement {
  return (
    <BaseDrawer.Root onOpenChange={onOpenChange} open={open}>
      {trigger !== undefined && <BaseDrawer.Trigger render={trigger} />}
      <DrawerPopup title={title}>{children}</DrawerPopup>
    </BaseDrawer.Root>
  )
}

export { Drawer }
export type { DrawerProps }

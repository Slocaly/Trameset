import type { ReactElement, ReactNode } from 'react'
import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { DrawerPopup } from './DrawerPopup.tsx'
import { useWideScreen } from './use-wide-screen.ts'

interface DrawerProps {
  readonly children: ReactNode
  readonly onOpenChange: (open: boolean) => void
  readonly open: boolean
  readonly side?: 'left' | 'right' | undefined
  readonly title: string
  readonly trigger?: ReactElement | undefined
}

function Drawer({
  children,
  onOpenChange,
  open,
  side = 'left',
  title,
  trigger,
}: DrawerProps): ReactElement {
  const swipeDirection = useWideScreen() ? side : 'down'

  return (
    <BaseDrawer.Root onOpenChange={onOpenChange} open={open} swipeDirection={swipeDirection}>
      {trigger !== undefined && <BaseDrawer.Trigger render={trigger} />}
      <DrawerPopup side={side} title={title}>
        {children}
      </DrawerPopup>
    </BaseDrawer.Root>
  )
}

export { Drawer }
export type { DrawerProps }

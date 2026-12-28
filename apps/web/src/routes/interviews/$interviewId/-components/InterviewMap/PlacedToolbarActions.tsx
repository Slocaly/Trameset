import type { JSX } from 'react'
import { ToolbarActions } from './ToolbarActions.tsx'

const TOOLBAR_PLACEMENT =
  'pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center *:pointer-events-auto md:inset-y-0 md:right-4 md:bottom-0 md:left-auto md:items-center'

interface PlacedToolbarActionsProps {
  readonly cloudsShown: boolean
  readonly finished: boolean
  readonly onFinish: () => void
  readonly onToggleClouds: () => void
}

export function PlacedToolbarActions({
  cloudsShown,
  finished,
  onFinish,
  onToggleClouds,
}: PlacedToolbarActionsProps): JSX.Element {
  return (
    <div className={TOOLBAR_PLACEMENT}>
      <div className="md:hidden">
        <ToolbarActions
          cloudsShown={cloudsShown}
          finished={finished}
          onFinish={onFinish}
          onToggleClouds={onToggleClouds}
          orientation="horizontal"
        />
      </div>
      <div className="hidden md:block">
        <ToolbarActions
          cloudsShown={cloudsShown}
          finished={finished}
          onFinish={onFinish}
          onToggleClouds={onToggleClouds}
          orientation="vertical"
        />
      </div>
    </div>
  )
}

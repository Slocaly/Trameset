import type { ReactElement, ReactNode } from 'react'
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { ToolbarOrientation } from './toolbar-orientation.ts'
import type { VariantProps } from 'class-variance-authority'
import { toolbarStyles } from './Toolbar.styles.ts'

export type ToolbarProps = VariantProps<typeof toolbarStyles> & {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function Toolbar({ orientation, ...props }: ToolbarProps): ReactElement {
  const chosen = orientation ?? 'horizontal'

  return (
    <ToolbarOrientation value={chosen}>
      <BaseToolbar.Root
        {...props}
        className={toolbarStyles({ orientation })}
        orientation={chosen}
      />
    </ToolbarOrientation>
  )
}

import type { ReactElement, ReactNode } from 'react'
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { toolbarStyles } from './Toolbar.styles.ts'

export interface ToolbarProps {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function Toolbar(props: ToolbarProps): ReactElement {
  return <BaseToolbar.Root {...props} className={toolbarStyles} />
}

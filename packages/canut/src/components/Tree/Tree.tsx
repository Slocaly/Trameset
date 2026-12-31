import type { ReactElement, ReactNode } from 'react'
import type { TreeHandle } from './use-tree.ts'
import { treeStyles } from './Tree.styles.ts'

interface TreeProps {
  readonly 'aria-label': string
  readonly children: ReactNode
  readonly tree: TreeHandle
}

function Tree({ 'aria-label': ariaLabel, children, tree }: TreeProps): ReactElement {
  return (
    <div role="tree" {...tree.containerProps} aria-label={ariaLabel} className={treeStyles}>
      {children}
    </div>
  )
}

export { Tree }
export type { TreeProps }

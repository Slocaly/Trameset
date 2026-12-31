import type { JSX } from 'react'
import { OutlineDrawer } from './OutlineDrawer.tsx'
import type { OutlineProps } from './use-outline-tree.ts'
import { OutlineTree } from './OutlineTree.tsx'

export function Outline(props: OutlineProps): JSX.Element {
  const { deck, interviewId, nodeId, nodes, unfolding } = props

  return (
    <aside className="px-4 pt-16 md:overflow-y-auto md:border-r md:border-line md:px-2 md:pb-4">
      <div className="md:hidden">
        <OutlineDrawer
          deck={deck}
          interviewId={interviewId}
          nodeId={nodeId}
          nodes={nodes}
          unfolding={unfolding}
        />
      </div>
      <div className="hidden md:block">
        <OutlineTree
          deck={deck}
          interviewId={interviewId}
          nodeId={nodeId}
          nodes={nodes}
          unfolding={unfolding}
        />
      </div>
    </aside>
  )
}

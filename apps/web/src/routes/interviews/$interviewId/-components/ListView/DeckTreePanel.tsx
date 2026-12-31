import { DeckTreeDrawer } from './DeckTreeDrawer.tsx'
import type { DeckTreeSource } from './use-deck-tree.ts'
import { DeckTreeTabs } from './DeckTreeTabs.tsx'
import type { JSX } from 'react'

export function DeckTreePanel(props: DeckTreeSource): JSX.Element {
  const { deck, interviewId, nodeId, nodes, unfolding } = props

  return (
    <aside className="px-4 pt-16 md:overflow-y-auto md:border-r md:border-line md:px-2 md:pb-4">
      <div className="md:hidden">
        <DeckTreeDrawer
          deck={deck}
          interviewId={interviewId}
          nodeId={nodeId}
          nodes={nodes}
          unfolding={unfolding}
        />
      </div>
      <div className="hidden md:block">
        <DeckTreeTabs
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

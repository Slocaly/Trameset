import type { DeckTreeRoot } from './deck-tree-nodes.ts'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import type { TreeHandle } from '@trameset/canut/use-tree'
import type { UnfoldedNodes } from '#src/routes/interviews/$interviewId/-db/use-unfolded-nodes.ts'
import { deckTreeNodes } from './deck-tree-nodes.ts'
import { searchNodes } from './search-nodes.ts'
import { useNavigate } from '@tanstack/react-router'
import { useTree } from '@trameset/canut/use-tree'

interface DeckTreeSource {
  readonly deck: DeckTreeRoot
  readonly interviewId: string
  readonly nodeId?: string | undefined
  readonly nodes: readonly NodeRecord[]
  readonly unfolding: UnfoldedNodes
}

interface DeckTreeOptions {
  readonly onSelect?: (() => void) | undefined
  readonly query: string
}

function useDeckTree(props: DeckTreeSource, { onSelect, query }: DeckTreeOptions): TreeHandle {
  const { deck, interviewId, nodes, unfolding } = props
  const navigate = useNavigate()

  const searching = query.trim() !== ''
  const found = searchNodes(nodes, query)

  return useTree({
    expanded: searching ? new Set(found.map(({ id }) => id)) : unfolding.unfolded,
    nodes: deckTreeNodes(deck, found),
    onAction: (id) => {
      onSelect?.()
      void navigate({
        params: { interviewId },
        search: { node: id, view: 'list' },
        to: '/interviews/$interviewId',
      })
    },
    onExpandedChange: (expanded) => {
      if (!searching) {
        unfolding.change(expanded)
      }
    },
    rootId: deck.id,
  })
}

export { useDeckTree }
export type { DeckTreeSource }

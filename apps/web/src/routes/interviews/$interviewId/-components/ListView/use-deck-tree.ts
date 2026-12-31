import type { DeckTreeRoot } from './deck-tree-nodes.ts'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import type { TreeHandle } from '@trameset/canut/use-tree'
import type { UnfoldedNodes } from '#src/routes/interviews/$interviewId/-components/InterviewMap/use-unfolded-nodes.ts'
import { deckTreeNodes } from './deck-tree-nodes.ts'
import { useNavigate } from '@tanstack/react-router'
import { useRevealNode } from './use-reveal-node.ts'
import { useTree } from '@trameset/canut/use-tree'

interface DeckTreeSource {
  readonly deck: DeckTreeRoot
  readonly interviewId: string
  readonly nodeId?: string | undefined
  readonly nodes: readonly NodeRecord[]
  readonly unfolding: UnfoldedNodes
}

function useDeckTree(props: DeckTreeSource, onSelect?: () => void): TreeHandle {
  const { deck, interviewId, nodeId, nodes, unfolding } = props
  const navigate = useNavigate()
  useRevealNode(nodes, nodeId, unfolding.unfold)

  return useTree({
    expanded: unfolding.unfolded,
    nodes: deckTreeNodes(deck, nodes),
    onAction: (id) => {
      onSelect?.()
      void navigate({
        params: { interviewId },
        search: { node: id, view: 'list' },
        to: '/interviews/$interviewId',
      })
    },
    onExpandedChange: unfolding.change,
    rootId: deck.id,
  })
}

export { useDeckTree }
export type { DeckTreeSource }

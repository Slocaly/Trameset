import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import type { OutlineRoot } from './outline-nodes.ts'
import type { TreeHandle } from '@trameset/canut/use-tree'
import type { UnfoldedNodes } from '#src/routes/interviews/$interviewId/-components/InterviewMap/use-unfolded-nodes.ts'
import { outlineNodes } from './outline-nodes.ts'
import { useNavigate } from '@tanstack/react-router'
import { useRevealNode } from './use-reveal-node.ts'
import { useTree } from '@trameset/canut/use-tree'

interface OutlineProps {
  readonly deck: OutlineRoot
  readonly interviewId: string
  readonly nodeId?: string | undefined
  readonly nodes: readonly NodeRecord[]
  readonly unfolding: UnfoldedNodes
}

function useOutlineTree(props: OutlineProps, onSelect?: () => void): TreeHandle {
  const { deck, interviewId, nodeId, nodes, unfolding } = props
  const navigate = useNavigate()
  useRevealNode(nodes, nodeId, unfolding.unfold)

  return useTree({
    expanded: unfolding.unfolded,
    nodes: outlineNodes(deck, nodes),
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

export { useOutlineTree }
export type { OutlineProps }

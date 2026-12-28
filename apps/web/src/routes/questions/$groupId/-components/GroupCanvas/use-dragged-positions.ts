import type { Node, OnNodeDrag, OnNodesChange, XYPosition } from '@xyflow/react'
import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useState } from 'react'

type MindmapNode = Node<MindmapLabel>
interface NodeState {
  readonly dragging: boolean
  readonly measured: NonNullable<MindmapNode['measured']>
  readonly position: XYPosition
  readonly selected: boolean
}

interface DraggedPositions {
  readonly nodes: MindmapNode[]
  readonly onNodeDragStop: OnNodeDrag<MindmapNode>
  readonly onNodesChange: OnNodesChange<MindmapNode>
}

const onNodeDragStop: OnNodeDrag<MindmapNode> = (_event, node) => {
  nodeCollection.update(node.id, (draft) => {
    draft.position = node.position
  })
}

function useDraggedPositions(stored: readonly MindmapNode[]): DraggedPositions {
  const [states, setStates] = useState<Record<string, NodeState>>({})

  const nodes = stored.map((node) => ({ ...node, ...states[node.id] }))

  const onNodesChange: OnNodesChange<MindmapNode> = (changes) => {
    const changed = changes.applyTo(nodes)
    setStates(
      Object.fromEntries(
        changed.map(({ dragging, id, measured, position, selected }) => [
          id,
          {
            dragging: dragging === true,
            measured: measured ?? {},
            position,
            selected: selected === true,
          },
        ]),
      ),
    )
  }

  return { nodes, onNodeDragStop, onNodesChange }
}

export { useDraggedPositions }

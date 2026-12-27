import type { Node, OnNodeDrag, OnNodesChange, XYPosition } from '@xyflow/react'
import type { MindmapLabel } from './mindmap.ts'
import { questionCollection } from '#src/db/question.collection.ts'
import { useState } from 'react'

type MindmapNode = Node<MindmapLabel>

interface DraggedPositions {
  readonly nodes: MindmapNode[]
  readonly onNodeDragStop: OnNodeDrag<MindmapNode>
  readonly onNodesChange: OnNodesChange<MindmapNode>
}

function useDraggedPositions(stored: readonly MindmapNode[]): DraggedPositions {
  const [dragged, setDragged] = useState<Record<string, XYPosition>>({})

  const nodes = stored.map((node) => {
    const position = dragged[node.id]

    return position ? { ...node, position } : node
  })

  const onNodesChange: OnNodesChange<MindmapNode> = (changes) => {
    for (const change of changes) {
      if (change.type === 'position' && change.position !== undefined) {
        const { id, position } = change
        setDragged((current) => ({ ...current, [id]: position }))
      }
    }
  }

  const onNodeDragStop: OnNodeDrag<MindmapNode> = (_event, node) => {
    questionCollection.update(node.id, (draft) => {
      draft.position = node.position
    })
    setDragged({})
  }

  return { nodes, onNodeDragStop, onNodesChange }
}

export { useDraggedPositions }

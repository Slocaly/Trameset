import { nodeHeight, nodeWidth } from '#src/routes/-components/Mindmap/placement.ts'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { NewNode } from '#src/routes/questions/$groupId/-components/NewNodeDialog/add-node.ts'
import type { NodePosition } from '#src/routes/questions/-db/node.collection.ts'

type DroppedNode = Omit<NewNode, 'kind' | 'text'> & { readonly parentLabel: string }

interface DropSource {
  readonly id: string
  readonly label: string
}

const half = 2

function dropFromPointer(
  group: MindmapGroup,
  source: DropSource,
  pointer: NodePosition,
): DroppedNode {
  const position = { x: pointer.x - nodeWidth / half, y: pointer.y - nodeHeight / half }

  return {
    groupId: group.id,
    parentId: source.id === group.id ? undefined : source.id,
    parentLabel: source.label,
    position,
  }
}

export { dropFromPointer }
export type { DroppedNode }

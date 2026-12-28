import type { NodeKind, NodePosition } from '#src/routes/questions/$groupId/-db/node.collection.ts'
import { nodeCollection } from '#src/routes/questions/$groupId/-db/node.collection.ts'

interface NewNode {
  readonly groupId: string
  readonly kind: NodeKind
  readonly parentId: string | undefined
  readonly position: NodePosition
  readonly text: string
}

function addNode({ groupId, kind, parentId, position, text }: NewNode): void {
  nodeCollection.insert({
    createdAt: Date.now(),
    groupId,
    id: crypto.randomUUID(),
    kind,
    parentId,
    position,
    text,
  })
}

export { addNode }
export type { NewNode }

import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

type NodeKind = 'group' | 'question'

type NodeSide = 'bottom' | 'left' | 'right' | 'top'

interface NodePosition {
  readonly x: number
  readonly y: number
}

interface NodeRecord {
  readonly createdAt: number
  readonly expectedAnswer?: string | undefined
  readonly groupId: string
  readonly id: string
  readonly kind?: NodeKind | undefined
  readonly mustAsk?: boolean | undefined
  readonly parentId?: string | undefined
  readonly position?: NodePosition | undefined
  readonly text: string
}

const nodeCollection = createCollection(
  localStorageCollectionOptions<NodeRecord>({
    getKey: (question) => question.id,
    storageKey: 'trameset:questions',
  }),
)

export { nodeCollection }
export type { NodeRecord, NodeKind, NodePosition, NodeSide }

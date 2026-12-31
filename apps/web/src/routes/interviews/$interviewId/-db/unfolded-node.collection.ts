import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

interface UnfoldedNode {
  readonly id: string
  readonly interviewId: string
  readonly nodeId: string
}

const unfoldedNodeCollection = createCollection(
  localStorageCollectionOptions<UnfoldedNode>({
    getKey: (unfoldedNode) => unfoldedNode.id,
    storageKey: 'trameset:unfolded-nodes',
  }),
)

export { unfoldedNodeCollection }

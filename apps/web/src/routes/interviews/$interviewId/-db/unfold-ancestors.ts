import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { nodePath } from '#src/routes/interviews/$interviewId/-components/ListView/node-path.ts'
import { unfoldNodes } from './unfold-nodes.ts'
import { unfoldedNodeCollection } from './unfolded-node.collection.ts'

async function unfoldAncestors(interviewId: string, nodeId: string | undefined): Promise<void> {
  await Promise.all([nodeCollection.preload(), unfoldedNodeCollection.preload()])
  const node = nodeCollection.get(nodeId ?? '')
  const ancestors = nodePath(nodeCollection.toArray, node?.parentId)

  unfoldNodes(
    interviewId,
    ancestors.map(({ id }) => id),
  )
}

export { unfoldAncestors }

import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'

function depthFirst(nodes: readonly NodeRecord[], parentId?: string): NodeRecord[] {
  const ordered: NodeRecord[] = []

  for (const node of nodes) {
    if (node.parentId === parentId) {
      ordered.push(node, ...depthFirst(nodes, node.id))
    }
  }

  return ordered
}

function nextQuestion(nodes: readonly NodeRecord[], nodeId: string): NodeRecord | undefined {
  const ordered = depthFirst(nodes)
  const following = ordered.slice(ordered.findIndex(({ id }) => id === nodeId))

  return following.find(({ id, kind }) => id !== nodeId && kind !== 'group')
}

export { nextQuestion }

import { unfoldedNodeCollection } from './unfolded-node.collection.ts'

function unfoldNodes(interviewId: string, nodeIds: Iterable<string>): void {
  for (const nodeId of nodeIds) {
    const id = `${interviewId}:${nodeId}`

    if (!unfoldedNodeCollection.has(id)) {
      unfoldedNodeCollection.insert({ id, interviewId, nodeId })
    }
  }
}

function foldNode(interviewId: string, nodeId: string): void {
  unfoldedNodeCollection.delete(`${interviewId}:${nodeId}`)
}

export { foldNode, unfoldNodes }

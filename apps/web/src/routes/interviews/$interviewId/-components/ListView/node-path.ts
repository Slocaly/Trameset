import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'

function nodePath(records: readonly NodeRecord[], nodeId: string | undefined): NodeRecord[] {
  const node = records.find(({ id }) => id === nodeId)

  return node ? [...nodePath(records, node.parentId), node] : []
}

export { nodePath }

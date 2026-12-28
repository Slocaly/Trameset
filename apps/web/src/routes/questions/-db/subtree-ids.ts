import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'

type TreeRecord = Pick<NodeRecord, 'id' | 'parentId'>

function subtreeIds(records: readonly TreeRecord[], rootId: string): string[] {
  const children = records.filter((record) => record.parentId === rootId)

  return [rootId, ...children.flatMap((child) => subtreeIds(records, child.id))]
}

export { subtreeIds }

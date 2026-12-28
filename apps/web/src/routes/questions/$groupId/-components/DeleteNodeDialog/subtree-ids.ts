import type { NodeRecord } from '#src/routes/questions/$groupId/-db/node.collection.ts'

function subtreeIds(records: readonly NodeRecord[], rootId: string): string[] {
  const children = records.filter((record) => record.parentId === rootId)

  return [rootId, ...children.flatMap((child) => subtreeIds(records, child.id))]
}

export { subtreeIds }

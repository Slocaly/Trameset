import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'

function shownRecords(records: readonly NodeRecord[], unfolded: ReadonlySet<string>): NodeRecord[] {
  const byId = new Map(records.map((record) => [record.id, record]))
  const isShown = ({ parentId }: NodeRecord): boolean => {
    const parent = byId.get(parentId ?? '')

    return !parent || (unfolded.has(parent.id) && isShown(parent))
  }

  return records.filter((record) => isShown(record))
}

export { shownRecords }

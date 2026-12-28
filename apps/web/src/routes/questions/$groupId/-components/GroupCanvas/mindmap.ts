import type { Edge, Node } from '@xyflow/react'
import type {
  NodePosition,
  NodeRecord,
} from '#src/routes/questions/$groupId/-db/node.collection.ts'
import {
  legacyPosition,
  nodeHeight,
  nodeWidth,
  opposites,
  rootPosition,
  sideToward,
} from './placement.ts'

type PlacedNode = NodeRecord & { readonly position: NodePosition }

interface MindmapGroup {
  readonly id: string
  readonly name: string
}

interface MindmapLabel extends Record<string, unknown> {
  readonly label: string
}

function withPositions(records: readonly NodeRecord[]): PlacedNode[] {
  return records.map((record, index) => ({
    ...record,
    position: record.position ?? legacyPosition(index),
  }))
}

function nodesAt(records: readonly NodeRecord[], nodes: readonly Node[]): NodeRecord[] {
  return records.map((record) => ({
    ...record,
    position: nodes.find((node) => node.id === record.id)?.position ?? record.position,
  }))
}

function mindmapEdges(group: MindmapGroup, allRecords: readonly NodeRecord[]): Edge[] {
  const records = withPositions(allRecords)
  const positions = new Map<string, NodePosition>([
    [group.id, rootPosition],
    ...records.map((record): [string, NodePosition] => [record.id, record.position]),
  ])

  return records.map((record) => {
    const source = record.parentId ?? group.id
    const side = sideToward(positions.get(source) ?? rootPosition, record.position)

    return {
      id: `${source}-${record.id}`,
      source,
      sourceHandle: side,
      target: record.id,
      targetHandle: opposites[side],
    }
  })
}

function mindmapNodes(
  group: MindmapGroup,
  allRecords: readonly NodeRecord[],
): Node<MindmapLabel>[] {
  const root: Node<MindmapLabel> = {
    data: { label: group.name },
    draggable: false,
    id: group.id,
    initialHeight: nodeHeight,
    position: rootPosition,
    type: 'root',
    width: nodeWidth,
  }

  const branches = withPositions(allRecords).map((record): Node<MindmapLabel> => ({
    data: { label: record.text },
    id: record.id,
    initialHeight: nodeHeight,
    position: record.position,
    type: record.kind === 'group' ? 'section' : 'question',
    width: nodeWidth,
  }))

  return [root, ...branches]
}

export type { MindmapGroup, MindmapLabel }
export { mindmapEdges, mindmapNodes, nodesAt }

import type { Edge, Node } from '@xyflow/react'
import type { Question } from '#src/db/question.collection.ts'

interface MindmapGroup {
  readonly id: string
  readonly name: string
}

interface MindmapLabel extends Record<string, unknown> {
  readonly groupId: string
  readonly label: string
}

interface NodeEntry {
  readonly groupId: string
  readonly id: string
  readonly label: string
  readonly type: string
}

interface Placement {
  readonly depth: number
  readonly startRow: number
}

const columnWidth = 280
const nodeWidth = 224
const nodeHeight = 104
const rowHeight = 128
const single = 1
const half = 2

function mindmapEdges(group: MindmapGroup, questions: readonly Question[]): Edge[] {
  return questions.map((question) => {
    const source = question.parentId ?? group.id

    return { id: `${source}-${question.id}`, source, target: question.id }
  })
}

function mindmapNode(
  node: NodeEntry,
  position: { readonly x: number; readonly y: number },
): Node<MindmapLabel> {
  return {
    data: { groupId: node.groupId, label: node.label },
    height: nodeHeight,
    id: node.id,
    position,
    type: node.type,
    width: nodeWidth,
  }
}

function mindmapNodes(group: MindmapGroup, questions: readonly Question[]): Node<MindmapLabel>[] {
  const childrenOf = (parentId: string): Question[] =>
    questions.filter((question) => (question.parentId ?? group.id) === parentId)

  const rowsOf = (id: string): number => {
    const children = childrenOf(id)

    if (children.length === 0) {
      return single
    }

    let total = 0
    for (const child of children) {
      total += rowsOf(child.id)
    }
    return total
  }

  const place = (node: NodeEntry, { depth, startRow }: Placement): Node<MindmapLabel>[] => {
    const own = mindmapNode(node, {
      x: depth * columnWidth,
      y: (startRow + (rowsOf(node.id) - single) / half) * rowHeight,
    })

    const descendants: Node<MindmapLabel>[] = []
    let row = startRow
    for (const child of childrenOf(node.id)) {
      descendants.push(
        ...place(
          { groupId: group.id, id: child.id, label: child.text, type: 'question' },
          { depth: depth + single, startRow: row },
        ),
      )
      row += rowsOf(child.id)
    }

    return [own, ...descendants]
  }

  return place(
    { groupId: group.id, id: group.id, label: group.name, type: 'root' },
    { depth: 0, startRow: 0 },
  )
}

export type { MindmapGroup, MindmapLabel }
export { mindmapEdges, mindmapNodes }

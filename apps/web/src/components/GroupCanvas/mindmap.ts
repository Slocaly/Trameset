import type { Edge, Node } from '@xyflow/react'
import { nodeHeight, nodeWidth, opposites, rootPosition } from './placement.ts'
import type { Question } from '#src/db/question.collection.ts'

interface MindmapGroup {
  readonly id: string
  readonly name: string
}

interface MindmapLabel extends Record<string, unknown> {
  readonly groupId: string
  readonly label: string
}

function mindmapEdges(group: MindmapGroup, questions: readonly Question[]): Edge[] {
  return questions.map((question) => {
    const source = question.parentId ?? group.id

    return {
      id: `${source}-${question.id}`,
      source,
      sourceHandle: question.side,
      target: question.id,
      targetHandle: opposites[question.side],
    }
  })
}

function mindmapNodes(group: MindmapGroup, questions: readonly Question[]): Node<MindmapLabel>[] {
  const root: Node<MindmapLabel> = {
    data: { groupId: group.id, label: group.name },
    draggable: false,
    height: nodeHeight,
    id: group.id,
    position: rootPosition,
    type: 'root',
    width: nodeWidth,
  }

  const branches = questions.map((question): Node<MindmapLabel> => ({
    data: { groupId: group.id, label: question.text },
    height: nodeHeight,
    id: question.id,
    position: question.position,
    type: 'question',
    width: nodeWidth,
  }))

  return [root, ...branches]
}

export type { MindmapGroup, MindmapLabel }
export { mindmapEdges, mindmapNodes }

import type { Edge, Node } from '@xyflow/react'
import { nodeHeight, nodeWidth, opposites, rootPosition, sideToward } from './placement.ts'
import type { Question } from '#src/db/question.collection.ts'

interface MindmapGroup {
  readonly id: string
  readonly name: string
}

interface MindmapLabel extends Record<string, unknown> {
  readonly label: string
}

function mindmapEdges(group: MindmapGroup, questions: readonly Question[]): Edge[] {
  const positions = new Map<string, Question['position']>([
    [group.id, rootPosition],
    ...questions.map((question): [string, Question['position']] => [
      question.id,
      question.position,
    ]),
  ])

  return questions.map((question) => {
    const source = question.parentId ?? group.id
    const side = sideToward(positions.get(source) ?? rootPosition, question.position)

    return {
      id: `${source}-${question.id}`,
      source,
      sourceHandle: side,
      target: question.id,
      targetHandle: opposites[side],
    }
  })
}

function mindmapNodes(group: MindmapGroup, questions: readonly Question[]): Node<MindmapLabel>[] {
  const root: Node<MindmapLabel> = {
    data: { label: group.name },
    draggable: false,
    height: nodeHeight,
    id: group.id,
    position: rootPosition,
    type: 'root',
    width: nodeWidth,
  }

  const branches = questions.map((question): Node<MindmapLabel> => ({
    data: { label: question.text },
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

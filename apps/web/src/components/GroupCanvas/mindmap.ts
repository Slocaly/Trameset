import type { Edge, Node } from '@xyflow/react'
import type { Question, QuestionPosition } from '#src/db/question.collection.ts'
import {
  legacyPosition,
  nodeHeight,
  nodeWidth,
  opposites,
  rootPosition,
  sideToward,
} from './placement.ts'

type PlacedQuestion = Question & { readonly position: QuestionPosition }

interface MindmapGroup {
  readonly id: string
  readonly name: string
}

interface MindmapLabel extends Record<string, unknown> {
  readonly label: string
}

function withPositions(questions: readonly Question[]): PlacedQuestion[] {
  return questions.map((question, index) => ({
    ...question,
    position: question.position ?? legacyPosition(index),
  }))
}

function questionsAt(questions: readonly Question[], nodes: readonly Node[]): Question[] {
  return questions.map((question) => ({
    ...question,
    position: nodes.find((node) => node.id === question.id)?.position ?? question.position,
  }))
}

function mindmapEdges(group: MindmapGroup, allQuestions: readonly Question[]): Edge[] {
  const questions = withPositions(allQuestions)
  const positions = new Map<string, QuestionPosition>([
    [group.id, rootPosition],
    ...questions.map((question): [string, QuestionPosition] => [question.id, question.position]),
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

function mindmapNodes(
  group: MindmapGroup,
  allQuestions: readonly Question[],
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

  const branches = withPositions(allQuestions).map((question): Node<MindmapLabel> => ({
    data: { label: question.text },
    id: question.id,
    initialHeight: nodeHeight,
    position: question.position,
    type: question.kind === 'group' ? 'section' : 'question',
    width: nodeWidth,
  }))

  return [root, ...branches]
}

export type { MindmapGroup, MindmapLabel }
export { mindmapEdges, mindmapNodes, questionsAt }

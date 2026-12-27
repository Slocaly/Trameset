import { nodeHeight, nodeWidth, sideToward } from './placement.ts'
import type { MindmapGroup } from './mindmap.ts'
import type { NewQuestion } from '#src/components/NewQuestionDialog/add-question.ts'
import type { QuestionPosition } from '#src/db/question.collection.ts'

type DroppedQuestion = Omit<NewQuestion, 'text'> & { readonly parentLabel: string }

interface DropSource {
  readonly id: string
  readonly label: string
  readonly position: QuestionPosition
}

const half = 2

function dropFromPointer(
  group: MindmapGroup,
  source: DropSource,
  pointer: QuestionPosition,
): DroppedQuestion {
  const position = { x: pointer.x - nodeWidth / half, y: pointer.y - nodeHeight / half }

  return {
    groupId: group.id,
    origin: source.position,
    parentId: source.id === group.id ? undefined : source.id,
    parentLabel: source.label,
    position,
    side: sideToward(source.position, position),
  }
}

export { dropFromPointer }
export type { DroppedQuestion }

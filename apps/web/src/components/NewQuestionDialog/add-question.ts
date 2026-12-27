import type { QuestionPosition, QuestionSide } from '#src/db/question.collection.ts'
import { questionCollection } from '#src/db/question.collection.ts'

interface NewQuestion {
  readonly groupId: string
  readonly parentId: string | undefined
  readonly position: QuestionPosition
  readonly side: QuestionSide
  readonly text: string
}

function addQuestion({ groupId, parentId, position, side, text }: NewQuestion): void {
  questionCollection.insert({
    createdAt: Date.now(),
    groupId,
    id: crypto.randomUUID(),
    parentId,
    position,
    side,
    text,
  })
}

export { addQuestion }
export type { NewQuestion }

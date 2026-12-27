import type { QuestionPosition, QuestionSide } from '#src/db/question.collection.ts'
import { nextQuestionPosition, rootPosition } from '#src/components/GroupCanvas/placement.ts'
import { questionCollection } from '#src/db/question.collection.ts'

interface NewQuestion {
  readonly groupId: string
  readonly origin: QuestionPosition
  readonly parentId: string | undefined
  readonly position?: QuestionPosition | undefined
  readonly side: QuestionSide
  readonly text: string
}

function addQuestion({ groupId, origin, parentId, position, side, text }: NewQuestion): void {
  const taken = [
    rootPosition,
    ...questionCollection.toArray
      .filter((question) => question.groupId === groupId)
      .map((question) => question.position),
  ]

  questionCollection.insert({
    createdAt: Date.now(),
    groupId,
    id: crypto.randomUUID(),
    parentId,
    position: position ?? nextQuestionPosition(origin, side, taken),
    side,
    text,
  })
}

export { addQuestion }
export type { NewQuestion }

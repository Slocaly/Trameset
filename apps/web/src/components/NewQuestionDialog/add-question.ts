import type { QuestionPosition } from '#src/db/question.collection.ts'
import { questionCollection } from '#src/db/question.collection.ts'

interface NewQuestion {
  readonly groupId: string
  readonly parentId: string | undefined
  readonly position: QuestionPosition
  readonly text: string
}

function addQuestion({ groupId, parentId, position, text }: NewQuestion): void {
  questionCollection.insert({
    createdAt: Date.now(),
    groupId,
    id: crypto.randomUUID(),
    parentId,
    position,
    text,
  })
}

export { addQuestion }
export type { NewQuestion }

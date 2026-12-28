import type { QuestionKind, QuestionPosition } from '#src/db/question.collection.ts'
import { questionCollection } from '#src/db/question.collection.ts'

interface NewQuestion {
  readonly groupId: string
  readonly kind: QuestionKind
  readonly parentId: string | undefined
  readonly position: QuestionPosition
  readonly text: string
}

function addQuestion({ groupId, kind, parentId, position, text }: NewQuestion): void {
  questionCollection.insert({
    createdAt: Date.now(),
    groupId,
    id: crypto.randomUUID(),
    kind,
    parentId,
    position,
    text,
  })
}

export { addQuestion }
export type { NewQuestion }

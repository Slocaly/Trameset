import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

type QuestionSide = 'bottom' | 'left' | 'right' | 'top'

interface QuestionPosition {
  readonly x: number
  readonly y: number
}

interface Question {
  readonly createdAt: number
  readonly groupId: string
  readonly id: string
  readonly parentId?: string | undefined
  readonly position: QuestionPosition
  readonly side: QuestionSide
  readonly text: string
}

const questionCollection = createCollection(
  localStorageCollectionOptions<Question>({
    getKey: (question) => question.id,
    storageKey: 'trameset:questions:v2',
  }),
)

export { questionCollection }
export type { Question, QuestionPosition, QuestionSide }

import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

type QuestionKind = 'group' | 'question'

type QuestionSide = 'bottom' | 'left' | 'right' | 'top'

interface QuestionPosition {
  readonly x: number
  readonly y: number
}

interface Question {
  readonly createdAt: number
  readonly groupId: string
  readonly id: string
  readonly kind?: QuestionKind | undefined
  readonly parentId?: string | undefined
  readonly position?: QuestionPosition | undefined
  readonly text: string
}

const questionCollection = createCollection(
  localStorageCollectionOptions<Question>({
    getKey: (question) => question.id,
    storageKey: 'trameset:questions',
  }),
)

export { questionCollection }
export type { Question, QuestionKind, QuestionPosition, QuestionSide }

import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

export interface Question {
  readonly createdAt: number
  readonly groupId: string
  readonly id: string
  readonly parentId?: string | undefined
  readonly text: string
}

export const questionCollection = createCollection(
  localStorageCollectionOptions<Question>({
    getKey: (question) => question.id,
    storageKey: 'trameset:questions',
  }),
)

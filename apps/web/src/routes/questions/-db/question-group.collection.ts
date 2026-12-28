import { BasicIndex, createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

export interface QuestionGroup {
  readonly createdAt: number
  readonly id: string
  readonly name: string
}

export const questionGroupCollection = createCollection({
  ...localStorageCollectionOptions<QuestionGroup>({
    getKey: (group) => group.id,
    storageKey: 'trameset:groups',
  }),
  autoIndex: 'eager',
  defaultIndexType: BasicIndex,
})

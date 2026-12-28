import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

export interface Interview {
  readonly createdAt: number
  readonly date: string
  readonly deckId: string
  readonly id: string
  readonly intervieweeName: string
  readonly status?: 'finished' | undefined
}

export const interviewCollection = createCollection(
  localStorageCollectionOptions<Interview>({
    getKey: (interview) => interview.id,
    storageKey: 'trameset:interviews',
  }),
)

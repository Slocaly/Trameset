import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

export interface AnswerRating {
  readonly id: string
  readonly interviewId: string
  readonly nodeId: string
  readonly rating: string
}

export const answerRatingCollection = createCollection(
  localStorageCollectionOptions<AnswerRating>({
    getKey: (answerRating) => answerRating.id,
    storageKey: 'trameset:answer-ratings',
  }),
)

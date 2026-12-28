import { eq, useLiveQuery } from '@tanstack/react-db'
import { answerRatingCollection } from './answer-rating.collection.ts'

export function useAnswerRatings(interviewId: string): ReadonlyMap<string, string> {
  const { data: answerRatings } = useLiveQuery((query) =>
    query
      .from({ answerRating: answerRatingCollection })
      .where(({ answerRating }) => eq(answerRating.interviewId, interviewId)),
  )

  return new Map(answerRatings.map((row) => [row.nodeId, row.rating]))
}

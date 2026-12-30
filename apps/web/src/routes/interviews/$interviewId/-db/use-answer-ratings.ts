import { eq, useLiveQuery } from '@tanstack/react-db'
import { interviewQuestionCollection } from './interview-question.collection.ts'

export function useAnswerRatings(interviewId: string): ReadonlyMap<string, string | undefined> {
  const { data: interviewQuestions } = useLiveQuery((query) =>
    query
      .from({ interviewQuestion: interviewQuestionCollection })
      .where(({ interviewQuestion }) => eq(interviewQuestion.interviewId, interviewId)),
  )

  return new Map(interviewQuestions.map(({ nodeId, rating }) => [nodeId, rating]))
}

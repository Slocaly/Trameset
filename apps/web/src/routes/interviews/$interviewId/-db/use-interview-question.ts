import { and, eq, useLiveQuery } from '@tanstack/react-db'
import type { InterviewQuestion } from './interview-question.collection.ts'
import { interviewQuestionCollection } from './interview-question.collection.ts'

interface Result {
  readonly interviewQuestion: InterviewQuestion | undefined
  readonly isLoading: boolean
}

export function useInterviewQuestion(interviewId: string, nodeId: string): Result {
  const { data: interviewQuestion, isLoading } = useLiveQuery((query) =>
    query
      .from({ row: interviewQuestionCollection })
      .where(({ row }) => and(eq(row.interviewId, interviewId), eq(row.nodeId, nodeId)))
      .findOne(),
  )

  return { interviewQuestion, isLoading }
}

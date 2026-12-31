import { and, eq, isUndefined, not, useLiveQuery } from '@tanstack/react-db'
import type { Rating } from './interview-question.collection.ts'
import { interviewQuestionCollection } from './interview-question.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'

interface ReportedQuestion {
  readonly id: string
  readonly note?: string | undefined
  readonly rating?: Rating | undefined
  readonly text: string
}

interface Report {
  readonly forgotten: readonly ReportedQuestion[]
  readonly isLoading: boolean
  readonly noted: readonly ReportedQuestion[]
  readonly rated: readonly ReportedQuestion[]
}

function useForgottenQuestions(interviewId: string, deckId: string): readonly ReportedQuestion[] {
  const { data: forgotten } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .leftJoin(
        {
          answer: query
            .from({ interviewQuestion: interviewQuestionCollection })
            .where(({ interviewQuestion }) =>
              and(
                eq(interviewQuestion.interviewId, interviewId),
                not(isUndefined(interviewQuestion.rating)),
              ),
            ),
        },
        ({ answer, node }) => eq(node.id, answer.nodeId),
      )
      .where(({ answer, node }) =>
        and(eq(node.groupId, deckId), eq(node.mustAsk, true), isUndefined(answer.id)),
      )
      .orderBy(({ node }) => node.createdAt, 'asc')
      .select(({ node }) => ({ id: node.id, text: node.text })),
  )

  return forgotten
}

function useReport(interviewId: string, deckId: string): Report {
  const forgotten = useForgottenQuestions(interviewId, deckId)
  const { data: questions, isLoading } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .leftJoin(
        {
          answer: query
            .from({ interviewQuestion: interviewQuestionCollection })
            .where(({ interviewQuestion }) => eq(interviewQuestion.interviewId, interviewId)),
        },
        ({ answer, node }) => eq(node.id, answer.nodeId),
      )
      .where(({ node }) => eq(node.groupId, deckId))
      .orderBy(({ node }) => node.createdAt, 'asc')
      .select(({ answer, node }) => ({
        id: node.id,
        mustAsk: node.mustAsk,
        note: answer.note,
        rating: answer.rating,
        text: node.text,
      })),
  )
  return {
    forgotten,
    isLoading,
    noted: questions.filter(({ note }) => note !== undefined),
    rated: questions.filter(({ rating }) => rating !== undefined),
  }
}

export { useReport }
export type { ReportedQuestion }

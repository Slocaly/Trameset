import { and, eq, isUndefined, not, useLiveQuery } from '@tanstack/react-db'
import type { Rating } from './interview-question.collection.ts'
import { interviewQuestionCollection } from './interview-question.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'

interface AnsweredQuestion {
  readonly id: string
  readonly note?: string | undefined
  readonly rating?: Rating | undefined
  readonly text: string
}

interface Report {
  readonly isLoading: boolean
  readonly questions: readonly AnsweredQuestion[]
}

function useReport(interviewId: string, deckId: string): Report {
  const { data: questions, isLoading } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .innerJoin(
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
      .where(({ node }) => eq(node.groupId, deckId))
      .orderBy(({ node }) => node.createdAt, 'asc')
      .select(({ answer, node }) => ({
        id: node.id,
        note: answer.note,
        rating: answer.rating,
        text: node.text,
      })),
  )

  return { isLoading, questions }
}

export { useReport }

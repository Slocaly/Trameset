import { and, eq, or, useLiveQuery } from '@tanstack/react-db'
import { interviewQuestionCollection } from './interview-question.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'

interface QuestionToAsk {
  readonly id: string
  readonly mustAsk?: boolean | undefined
  readonly rating?: string | undefined
  readonly text: string
}

function useQuestionsToAsk(interviewId: string, deckId: string): readonly QuestionToAsk[] {
  const { data: questions } = useLiveQuery((query) =>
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
      .where(({ answer, node }) =>
        and(eq(node.groupId, deckId), or(eq(node.mustAsk, true), eq(answer.pinned, true))),
      )
      .orderBy(({ node }) => node.createdAt, 'asc')
      .select(({ answer, node }) => ({
        id: node.id,
        mustAsk: node.mustAsk,
        rating: answer.rating,
        text: node.text,
      })),
  )

  return questions
}

export { useQuestionsToAsk }
export type { QuestionToAsk }

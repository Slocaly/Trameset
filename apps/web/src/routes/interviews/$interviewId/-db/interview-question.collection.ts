import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

type Rating = 'average' | 'good' | 'weak'

interface InterviewQuestion {
  readonly id: string
  readonly interviewId: string
  readonly nodeId: string
  readonly note?: string | undefined
  readonly pinned?: boolean | undefined
  readonly rating?: Rating | undefined
}

const interviewQuestionCollection = createCollection(
  localStorageCollectionOptions<InterviewQuestion>({
    getKey: (interviewQuestion) => interviewQuestion.id,
    storageKey: 'trameset:interview-questions',
  }),
)

export { interviewQuestionCollection }
export type { InterviewQuestion, Rating }

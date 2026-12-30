import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

export interface InterviewQuestion {
  readonly id: string
  readonly interviewId: string
  readonly nodeId: string
  readonly note?: string | undefined
  readonly pinned?: boolean | undefined
  readonly rating?: string | undefined
}

export const interviewQuestionCollection = createCollection(
  localStorageCollectionOptions<InterviewQuestion>({
    getKey: (interviewQuestion) => interviewQuestion.id,
    storageKey: 'trameset:interview-questions',
  }),
)

import type { InterviewQuestion } from './interview-question.collection.ts'
import { interviewQuestionCollection } from './interview-question.collection.ts'

type Changes = Pick<InterviewQuestion, 'note' | 'pinned' | 'rating'>

function saveInterviewQuestion(
  { interviewId, nodeId }: Pick<InterviewQuestion, 'interviewId' | 'nodeId'>,
  changes: Changes,
): void {
  const id = `${interviewId}:${nodeId}`

  if (interviewQuestionCollection.has(id)) {
    interviewQuestionCollection.update(id, (draft) => {
      Object.assign(draft, changes)
    })
  } else {
    interviewQuestionCollection.insert({ ...changes, id, interviewId, nodeId })
  }
}

export { saveInterviewQuestion }

import { InterviewMap } from './InterviewMap/InterviewMap.tsx'
import type { JSX } from 'react'
import { NodeNavigator } from './NodeNavigator.tsx'
import type { QuestionGroup } from '#src/routes/questions/-db/question-group.collection.ts'

interface DeckViewsProps {
  readonly deck: QuestionGroup
  readonly interviewId: string
}

export function DeckViews({ deck, interviewId }: DeckViewsProps): JSX.Element {
  return (
    <>
      <NodeNavigator deck={deck} interviewId={interviewId} />
      <div className="h-[60vh] rounded-lg border border-line">
        <InterviewMap deck={deck} interviewId={interviewId} />
      </div>
    </>
  )
}

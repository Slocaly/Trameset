import { AnswerScale } from '#src/routes/interviews/$interviewId/-components/AnswerScale.tsx'
import { ExpectedAnswer } from './ExpectedAnswer.tsx'
import type { JSX } from 'react'
import { PinButton } from './PinButton.tsx'
import { QuestionNote } from './QuestionNote.tsx'

interface QuestionPanelProps {
  readonly interviewId: string
  readonly nodeId: string
  readonly ratingPlacement?: 'docked' | 'inline' | undefined
}

const RATING_PLACEMENTS = {
  docked:
    'max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:border-t max-md:border-line max-md:bg-surface max-md:px-4 max-md:pt-3 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]',
  inline: '',
}

export function QuestionPanel({
  interviewId,
  nodeId,
  ratingPlacement = 'inline',
}: QuestionPanelProps): JSX.Element {
  return (
    <div className="grid gap-4">
      <ExpectedAnswer nodeId={nodeId} />
      <QuestionNote interviewId={interviewId} nodeId={nodeId} />
      <div className={RATING_PLACEMENTS[ratingPlacement]}>
        <AnswerScale interviewId={interviewId} nodeId={nodeId} />
      </div>
      <PinButton interviewId={interviewId} nodeId={nodeId} />
    </div>
  )
}

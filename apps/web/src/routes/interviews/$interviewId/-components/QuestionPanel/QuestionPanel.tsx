import { AnswerScale } from '#src/routes/interviews/$interviewId/-components/AnswerScale.tsx'
import { ExpectedAnswer } from './ExpectedAnswer.tsx'
import type { JSX } from 'react'
import { PinButton } from './PinButton.tsx'
import { QuestionNote } from './QuestionNote.tsx'

interface QuestionPanelProps {
  readonly interviewId: string
  readonly nodeId: string
}

export function QuestionPanel({ interviewId, nodeId }: QuestionPanelProps): JSX.Element {
  return (
    <div className="grid gap-4">
      <ExpectedAnswer nodeId={nodeId} />
      <QuestionNote interviewId={interviewId} nodeId={nodeId} />
      <AnswerScale interviewId={interviewId} nodeId={nodeId} />
      <PinButton interviewId={interviewId} nodeId={nodeId} />
    </div>
  )
}

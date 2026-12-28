import { AnswerScale } from './AnswerScale.tsx'
import type { JSX } from 'react'

interface CurrentNodeProps {
  readonly interviewId: string
  readonly label: string
  readonly questionId?: string | undefined
}

export function CurrentNode({ interviewId, label, questionId }: CurrentNodeProps): JSX.Element {
  return (
    <div className="grid justify-items-start gap-4">
      <h2
        aria-live="polite"
        className="text-2xl font-semibold text-balance wrap-anywhere md:text-3xl"
      >
        {label}
      </h2>
      {questionId !== undefined && (
        <AnswerScale interviewId={interviewId} key={questionId} nodeId={questionId} />
      )}
    </div>
  )
}

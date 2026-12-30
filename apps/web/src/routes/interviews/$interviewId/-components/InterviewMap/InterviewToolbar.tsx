import { FinishDialog } from '#src/routes/interviews/$interviewId/-components/FinishDialog.tsx'
import type { JSX } from 'react'
import { PlacedToolbarActions } from './PlacedToolbarActions.tsx'
import { useState } from 'react'

interface InterviewToolbarProps {
  readonly cloudsShown: boolean
  readonly finished: boolean
  readonly interviewId: string
  readonly onToggleClouds: () => void
}

export function InterviewToolbar({
  cloudsShown,
  finished,
  interviewId,
  onToggleClouds,
}: InterviewToolbarProps): JSX.Element {
  const [finishing, setFinishing] = useState(false)
  const finish = (): void => {
    setFinishing(true)
  }

  return (
    <>
      <PlacedToolbarActions
        cloudsShown={cloudsShown}
        finished={finished}
        onFinish={finish}
        onToggleClouds={onToggleClouds}
      />
      <FinishDialog interviewId={interviewId} onOpenChange={setFinishing} open={finishing} />
    </>
  )
}

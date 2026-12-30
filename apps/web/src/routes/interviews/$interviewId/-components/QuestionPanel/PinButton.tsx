import { Button } from '@trameset/canut/button'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { saveInterviewQuestion } from '#src/routes/interviews/$interviewId/-db/save-interview-question.ts'
import { useInterviewQuestion } from '#src/routes/interviews/$interviewId/-db/use-interview-question.ts'
import { useTranslation } from 'react-i18next'

interface PinButtonProps {
  readonly interviewId: string
  readonly nodeId: string
}

export function PinButton({ interviewId, nodeId }: PinButtonProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { interviewQuestion, isLoading } = useInterviewQuestion(interviewId, nodeId)

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  const pinned = interviewQuestion?.pinned === true
  const toggle = (): void => {
    saveInterviewQuestion({ interviewId, nodeId }, { pinned: !pinned })
  }

  return (
    <Button aria-pressed={pinned} onClick={toggle} variant={pinned ? 'primary' : 'secondary'}>
      {t('page.question.pin')}
    </Button>
  )
}

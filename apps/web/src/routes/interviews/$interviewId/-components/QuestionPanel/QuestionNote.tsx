import type { ChangeEvent, JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { Textarea } from '@trameset/canut/textarea'
import { saveInterviewQuestion } from '#src/routes/interviews/$interviewId/-db/save-interview-question.ts'
import { useInterviewQuestion } from '#src/routes/interviews/$interviewId/-db/use-interview-question.ts'
import { useTranslation } from 'react-i18next'

interface QuestionNoteProps {
  readonly interviewId: string
  readonly nodeId: string
}

export function QuestionNote({ interviewId, nodeId }: QuestionNoteProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { interviewQuestion, isLoading } = useInterviewQuestion(interviewId, nodeId)

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  const write = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    saveInterviewQuestion({ interviewId, nodeId }, { note: event.target.value || undefined })
  }

  return (
    <Textarea
      aria-label={t('page.question.note')}
      onChange={write}
      placeholder={t('page.question.note')}
      value={interviewQuestion?.note ?? ''}
    />
  )
}

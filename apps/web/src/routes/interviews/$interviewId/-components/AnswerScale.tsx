import { eq, useLiveQuery } from '@tanstack/react-db'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { Scale } from '@trameset/canut/scale'
import { ScaleItem } from '@trameset/canut/scale-item'
import { interviewQuestionCollection } from '#src/routes/interviews/$interviewId/-db/interview-question.collection.ts'
import { useTranslation } from 'react-i18next'

interface AnswerScaleProps {
  readonly interviewId: string
  readonly nodeId: string
}

export function AnswerScale({ interviewId, nodeId }: AnswerScaleProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const id = `${interviewId}:${nodeId}`
  const { data: interviewQuestion, isLoading } = useLiveQuery((query) =>
    query
      .from({ interviewQuestion: interviewQuestionCollection })
      .where(({ interviewQuestion: row }) => eq(row.id, id))
      .findOne(),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  const rate = (chosen: string): void => {
    const rating = chosen === '' ? undefined : chosen

    if (interviewQuestion) {
      interviewQuestionCollection.update(id, (draft) => {
        Object.assign(draft, { rating })
      })
    } else {
      interviewQuestionCollection.insert({ id, interviewId, nodeId, rating })
    }
  }

  return (
    <Scale
      aria-label={t('page.rating.label')}
      onValueChange={rate}
      value={interviewQuestion?.rating ?? ''}
      variant="horizontal"
    >
      <ScaleItem value="good" variant="success">
        {t('page.rating.good')}
      </ScaleItem>
      <ScaleItem value="average" variant="warning">
        {t('page.rating.average')}
      </ScaleItem>
      <ScaleItem value="weak" variant="danger">
        {t('page.rating.weak')}
      </ScaleItem>
    </Scale>
  )
}

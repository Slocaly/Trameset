import { eq, useLiveQuery } from '@tanstack/react-db'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { Scale } from '@trameset/canut/scale'
import { ScaleItem } from '@trameset/canut/scale-item'
import { answerRatingCollection } from '#src/routes/interviews/$interviewId/-db/answer-rating.collection.ts'
import { useTranslation } from 'react-i18next'

interface AnswerScaleProps {
  readonly interviewId: string
  readonly nodeId: string
}

export function AnswerScale({ interviewId, nodeId }: AnswerScaleProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const id = `${interviewId}:${nodeId}`
  const { data: answerRating, isLoading } = useLiveQuery((query) =>
    query
      .from({ answerRating: answerRatingCollection })
      .where(({ answerRating: row }) => eq(row.id, id))
      .findOne(),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  const rate = (rating: string): void => {
    if (rating === '') {
      answerRatingCollection.delete(id)
    } else if (answerRating) {
      answerRatingCollection.update(id, (draft) => {
        Object.assign(draft, { rating })
      })
    } else {
      answerRatingCollection.insert({ id, interviewId, nodeId, rating })
    }
  }

  return (
    <div className="shrink-0">
      <Scale
        aria-label={t('page.rating.label')}
        onValueChange={rate}
        value={answerRating?.rating ?? ''}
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
    </div>
  )
}

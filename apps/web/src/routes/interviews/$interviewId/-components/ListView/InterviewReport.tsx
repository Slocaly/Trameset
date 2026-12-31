import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { List } from '@trameset/canut/list'
import { ListItem } from '@trameset/canut/list-item'
import { LoadingState } from '@trameset/canut/loading-state'
import { useReport } from '#src/routes/interviews/$interviewId/-db/use-report.ts'
import { useTranslation } from 'react-i18next'

interface InterviewReportProps {
  readonly deckId: string
  readonly interviewId: string
  readonly onSelect?: (() => void) | undefined
}

const RATING_VARIANTS = { average: 'warning', good: 'success', weak: 'danger' } as const

export function InterviewReport({
  deckId,
  interviewId,
  onSelect,
}: InterviewReportProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { isLoading, questions } = useReport(interviewId, deckId)

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  if (questions.length === 0) {
    return <p className="text-sm text-fg-muted">{t('page.report.empty')}</p>
  }

  return (
    <List aria-label={t('page.report.label')}>
      {questions.map(({ id, note, rating, text }) => (
        <ListItem
          as={
            <Link
              onClick={onSelect}
              params={{ interviewId }}
              search={{ node: id, view: 'list' }}
              to="/interviews/$interviewId"
            />
          }
          description={note}
          key={id}
          variant={rating && RATING_VARIANTS[rating]}
        >
          {text}
          <span className="sr-only">{rating && `, ${t(`page.rating.${rating}`)}`}</span>
        </ListItem>
      ))}
    </List>
  )
}

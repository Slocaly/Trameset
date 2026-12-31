import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { ReportSection } from './ReportSection.tsx'
import type { ReportedQuestion } from '#src/routes/interviews/$interviewId/-db/use-report.ts'
import { useReport } from '#src/routes/interviews/$interviewId/-db/use-report.ts'
import { useTranslation } from 'react-i18next'

interface InterviewReportProps {
  readonly deckId: string
  readonly interviewId: string
  readonly onSelect?: (() => void) | undefined
}

const RATING_LABELS: Record<
  string,
  'page.rating.average' | 'page.rating.good' | 'page.rating.weak'
> = {
  average: 'page.rating.average',
  good: 'page.rating.good',
  weak: 'page.rating.weak',
}

export function InterviewReport(props: InterviewReportProps): JSX.Element {
  const { deckId, interviewId, onSelect } = props
  const { t } = useTranslation('interviews')
  const { forgotten, isLoading, noted, rated } = useReport(interviewId, deckId)
  const describeRating = ({ rating }: ReportedQuestion): string | undefined => {
    const label = RATING_LABELS[rating ?? '']

    return label && t(label)
  }

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  return (
    <div className="grid gap-4">
      <ReportSection
        describe={describeRating}
        interviewId={interviewId}
        onSelect={onSelect}
        questions={rated}
        title={t('page.report.rated')}
      />
      <ReportSection
        describe={({ note }) => note}
        interviewId={interviewId}
        onSelect={onSelect}
        questions={noted}
        title={t('page.report.notes')}
      />
      <ReportSection
        interviewId={interviewId}
        onSelect={onSelect}
        questions={forgotten}
        title={t('page.report.forgotten')}
      />
    </div>
  )
}

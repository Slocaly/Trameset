import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { ReportSection } from './ReportSection.tsx'
import { useReport } from '#src/routes/interviews/$interviewId/-db/use-report.ts'
import { useTranslation } from 'react-i18next'

interface InterviewReportProps {
  readonly deckId: string
  readonly interviewId: string
  readonly onSelect?: (() => void) | undefined
}

export function InterviewReport({
  deckId,
  interviewId,
  onSelect,
}: InterviewReportProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { forgotten, isLoading, noted, rated } = useReport(interviewId, deckId)
  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  return (
    <div className="grid gap-4">
      <ReportSection
        describe={({ rating }) => rating && t(`page.rating.${rating}`)}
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

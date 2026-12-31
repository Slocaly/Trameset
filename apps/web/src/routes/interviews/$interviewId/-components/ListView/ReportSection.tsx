import type { JSX } from 'react'
import { ReportList } from './ReportList.tsx'
import type { ReportedQuestion } from '#src/routes/interviews/$interviewId/-db/use-report.ts'
import { useTranslation } from 'react-i18next'

interface ReportSectionProps {
  readonly describe?: ((question: ReportedQuestion) => string | undefined) | undefined
  readonly interviewId: string
  readonly onSelect?: (() => void) | undefined
  readonly questions: readonly ReportedQuestion[]
  readonly title: string
}

export function ReportSection(props: ReportSectionProps): JSX.Element {
  const { describe, interviewId, onSelect, questions, title } = props
  const { t } = useTranslation('interviews')

  return (
    <section className="grid gap-2">
      <h3 className="text-sm font-semibold text-fg">{title}</h3>
      {questions.length === 0 && <p className="text-sm text-fg-muted">{t('page.report.none')}</p>}
      <ReportList
        describe={describe}
        interviewId={interviewId}
        label={title}
        onSelect={onSelect}
        questions={questions}
      />
    </section>
  )
}

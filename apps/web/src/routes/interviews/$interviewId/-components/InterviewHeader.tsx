import { ArrowLeft } from 'lucide-react'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

interface InterviewHeaderProps {
  readonly intervieweeName: string
}

export function InterviewHeader({ intervieweeName }: InterviewHeaderProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <div className="grid gap-1 border-b border-line pb-4">
      <div className="flex items-center gap-2 text-sm text-fg-muted">
        <ArrowLeft aria-hidden="true" size={16} />
        <Link to="/interviews">{t('page.back')}</Link>
      </div>
      <h1 className="text-lg font-semibold">{intervieweeName}</h1>
    </div>
  )
}

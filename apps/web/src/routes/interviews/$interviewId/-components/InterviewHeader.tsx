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
    <div className="flex items-center gap-3">
      <Link aria-label={t('page.back')} to="/interviews">
        <ArrowLeft aria-hidden="true" size={20} />
      </Link>
      <h1 className="font-semibold">{intervieweeName}</h1>
    </div>
  )
}

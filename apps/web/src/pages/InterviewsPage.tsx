import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function InterviewsPage(): JSX.Element {
  const { t: translate } = useTranslation()

  return <h1 className="text-2xl font-semibold">{translate('pages.interviews.title')}</h1>
}

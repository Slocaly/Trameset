import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function QuestionsPage(): JSX.Element {
  const { t: translate } = useTranslation()

  return <h1 className="text-2xl font-semibold">{translate('pages.questions.title')}</h1>
}

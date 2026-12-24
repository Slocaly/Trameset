import type { JSX } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function QuestionsPage(): JSX.Element {
  const { t: translate } = useTranslation()

  return <h1 className="text-2xl font-semibold">{translate('pages.questions.title')}</h1>
}

export const Route = createFileRoute('/questions')({ component: QuestionsPage })

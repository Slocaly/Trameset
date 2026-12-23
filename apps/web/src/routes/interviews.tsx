import type { JSX } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function InterviewsPage(): JSX.Element {
  const { t: translate } = useTranslation()

  return <h1 className="text-2xl font-semibold">{translate('pages.interviews.title')}</h1>
}

export const Route = createFileRoute('/interviews')({ component: InterviewsPage })

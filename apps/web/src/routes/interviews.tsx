import type { JSX } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function InterviewsPage(): JSX.Element {
  const { t: translate } = useTranslation('interviews')

  return <h1 className="text-2xl font-semibold">{translate('title')}</h1>
}

export const Route = createFileRoute('/interviews')({ component: InterviewsPage })

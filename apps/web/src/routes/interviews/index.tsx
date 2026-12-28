import type { JSX } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function InterviewsPage(): JSX.Element {
  const { t } = useTranslation('interviews')

  return <h1 className="text-2xl font-semibold">{t('title')}</h1>
}

export const Route = createFileRoute('/interviews/')({ component: InterviewsPage })

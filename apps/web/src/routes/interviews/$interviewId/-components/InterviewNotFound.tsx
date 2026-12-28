import { EmptyState } from '@trameset/canut/empty-state'
import { EmptyStateDescription } from '@trameset/canut/empty-state-description'
import { EmptyStateTitle } from '@trameset/canut/empty-state-title'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export function InterviewNotFound(): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <EmptyState>
      <EmptyStateTitle level="h2">{t('page.notFound.title')}</EmptyStateTitle>
      <EmptyStateDescription>{t('page.notFound.description')}</EmptyStateDescription>
      <Link to="/interviews">{t('page.back')}</Link>
    </EmptyState>
  )
}

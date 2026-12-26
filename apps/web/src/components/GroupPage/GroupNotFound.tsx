import { EmptyState } from '@trameset/canut/empty-state'
import { EmptyStateDescription } from '@trameset/canut/empty-state-description'
import { EmptyStateTitle } from '@trameset/canut/empty-state-title'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export function GroupNotFound(): JSX.Element {
  const { t } = useTranslation('questions')

  return (
    <EmptyState>
      <EmptyStateTitle level="h2">{t('group.notFound.title')}</EmptyStateTitle>
      <EmptyStateDescription>{t('group.notFound.description')}</EmptyStateDescription>
      <Link to="/questions">{t('group.back')}</Link>
    </EmptyState>
  )
}

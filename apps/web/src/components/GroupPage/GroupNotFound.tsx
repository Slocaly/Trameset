import { EmptyState } from '@trameset/canut/empty-state'
import { EmptyStateDescription } from '@trameset/canut/empty-state-description'
import { EmptyStateTitle } from '@trameset/canut/empty-state-title'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export function GroupNotFound(): JSX.Element {
  const { t: translate } = useTranslation('questions')

  return (
    <EmptyState>
      <EmptyStateTitle level="h2">{translate('group.notFound.title')}</EmptyStateTitle>
      <EmptyStateDescription>{translate('group.notFound.description')}</EmptyStateDescription>
      <Link to="/questions">{translate('group.back')}</Link>
    </EmptyState>
  )
}

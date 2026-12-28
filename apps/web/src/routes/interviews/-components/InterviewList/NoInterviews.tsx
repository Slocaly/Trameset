import { EmptyState } from '@trameset/canut/empty-state'
import { EmptyStateDescription } from '@trameset/canut/empty-state-description'
import { EmptyStateTitle } from '@trameset/canut/empty-state-title'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function NoInterviews(): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <EmptyState>
      <EmptyStateTitle level="h2">{t('empty.title')}</EmptyStateTitle>
      <EmptyStateDescription>{t('empty.description')}</EmptyStateDescription>
    </EmptyState>
  )
}

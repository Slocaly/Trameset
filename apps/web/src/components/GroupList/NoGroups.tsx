import { EmptyState } from '@trameset/canut/empty-state'
import { EmptyStateDescription } from '@trameset/canut/empty-state-description'
import { EmptyStateTitle } from '@trameset/canut/empty-state-title'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function NoGroups(): JSX.Element {
  const { t: translate } = useTranslation()

  return (
    <EmptyState>
      <EmptyStateTitle level="h2">{translate('pages.questions.empty.title')}</EmptyStateTitle>
      <EmptyStateDescription>
        {translate('pages.questions.empty.description')}
      </EmptyStateDescription>
    </EmptyState>
  )
}

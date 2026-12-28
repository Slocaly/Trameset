import { CloudsButton } from './CloudsButton.tsx'
import type { JSX } from 'react'
import { RecenterButton } from './RecenterButton.tsx'
import { Toolbar } from '@trameset/canut/toolbar'
import { useTranslation } from 'react-i18next'

interface ToolbarActionsProps {
  readonly cloudsShown: boolean
  readonly onToggleClouds: () => void
  readonly orientation: 'horizontal' | 'vertical'
}

export function ToolbarActions({
  cloudsShown,
  onToggleClouds,
  orientation,
}: ToolbarActionsProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <Toolbar aria-label={t('page.actions')} orientation={orientation}>
      <RecenterButton />
      <CloudsButton onToggle={onToggleClouds} shown={cloudsShown} />
    </Toolbar>
  )
}

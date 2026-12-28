import { CloudsButton } from './CloudsButton.tsx'
import type { JSX } from 'react'
import { RecenterButton } from './RecenterButton.tsx'
import { Toolbar } from '@trameset/canut/toolbar'
import { useTranslation } from 'react-i18next'
import { useWideScreen } from './use-wide-screen.ts'

interface InterviewToolbarProps {
  readonly cloudsShown: boolean
  readonly onToggleClouds: () => void
}

export function InterviewToolbar({
  cloudsShown,
  onToggleClouds,
}: InterviewToolbarProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const wide = useWideScreen()

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center *:pointer-events-auto md:inset-y-0 md:right-4 md:bottom-0 md:left-auto md:items-center">
      <Toolbar aria-label={t('page.actions')} orientation={wide ? 'vertical' : 'horizontal'}>
        <RecenterButton />
        <CloudsButton onToggle={onToggleClouds} shown={cloudsShown} />
      </Toolbar>
    </div>
  )
}

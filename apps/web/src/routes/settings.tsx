import type { JSX } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function SettingsPage(): JSX.Element {
  const { t: translate } = useTranslation()

  return <h1 className="text-2xl font-semibold">{translate('pages.settings.title')}</h1>
}

export const Route = createFileRoute('/settings')({ component: SettingsPage })

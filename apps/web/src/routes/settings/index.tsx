import type { JSX } from 'react'
import { ThemeSetting } from '#src/routes/settings/-components/ThemeSetting/ThemeSetting.tsx'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function SettingsPage(): JSX.Element {
  const { t } = useTranslation('settings')

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">{t('title')}</h1>
      <ThemeSetting />
    </div>
  )
}

export const Route = createFileRoute('/settings/')({ component: SettingsPage })

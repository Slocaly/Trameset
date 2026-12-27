import type { JSX } from 'react'
import { ThemeSwitcher } from './ThemeSwitcher.tsx'
import { useTranslation } from 'react-i18next'

export function ThemeSetting(): JSX.Element {
  const { t } = useTranslation('settings')

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">{t('theme.label')}</h2>
      <ThemeSwitcher />
    </section>
  )
}

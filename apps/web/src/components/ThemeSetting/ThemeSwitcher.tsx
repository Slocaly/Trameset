import {
  THEME_PREFERENCES,
  isThemePreference,
  readThemePreference,
  saveThemePreference,
} from '#src/theme/theme.ts'
import type { JSX } from 'react'
import { SegmentedControl } from '@trameset/canut/segmented-control'
import { SegmentedControlItem } from '@trameset/canut/segmented-control-item'
import { ThemeIcon } from './ThemeIcon.tsx'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function ThemeSwitcher(): JSX.Element {
  const { t } = useTranslation('settings')
  const [preference, setPreference] = useState(readThemePreference)

  function changePreference(value: string): void {
    if (isThemePreference(value)) {
      setPreference(value)
      saveThemePreference(value)
    }
  }

  return (
    <SegmentedControl
      aria-label={t('theme.label')}
      onValueChange={changePreference}
      value={preference}
    >
      {THEME_PREFERENCES.map((option) => (
        <SegmentedControlItem icon={<ThemeIcon preference={option} />} key={option} value={option}>
          {t(`theme.${option}`)}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

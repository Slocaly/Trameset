import { isThemePreference, readThemePreference, saveThemePreference } from '#src/theme/theme.ts'
import type { JSX } from 'react'
import { MonitorIcon } from './MonitorIcon.tsx'
import { MoonIcon } from './MoonIcon.tsx'
import { SegmentedControl } from '@trameset/canut/segmented-control'
import { SegmentedControlItem } from '@trameset/canut/segmented-control-item'
import { SunIcon } from './SunIcon.tsx'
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
      <SegmentedControlItem icon={<MonitorIcon />} value="system">
        {t('theme.system')}
      </SegmentedControlItem>
      <SegmentedControlItem icon={<SunIcon />} value="light">
        {t('theme.light')}
      </SegmentedControlItem>
      <SegmentedControlItem icon={<MoonIcon />} value="dark">
        {t('theme.dark')}
      </SegmentedControlItem>
    </SegmentedControl>
  )
}

import { CalendarDays, CircleHelp, Settings } from 'lucide-react'
import { BottomNav } from '@trameset/canut/bottom-nav'
import { BottomNavigationItem } from './BottomNavigationItem.tsx'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function BottomNavigation(): JSX.Element {
  const { t } = useTranslation('navigation')

  return (
    <BottomNav aria-label={t('label')}>
      <BottomNavigationItem icon={CalendarDays} label={t('interviews')} to="/interviews" />
      <BottomNavigationItem icon={CircleHelp} label={t('questions')} to="/questions" />
      <BottomNavigationItem icon={Settings} label={t('settings')} to="/settings" />
    </BottomNav>
  )
}

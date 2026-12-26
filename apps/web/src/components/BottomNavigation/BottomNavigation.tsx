import { CalendarDays, CircleHelp, Settings } from 'lucide-react'
import { BottomNav } from '@trameset/canut/bottom-nav'
import { BottomNavigationItem } from './BottomNavigationItem.tsx'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function BottomNavigation(): JSX.Element {
  const { t: translate } = useTranslation('navigation')

  return (
    <BottomNav aria-label={translate('label')}>
      <BottomNavigationItem icon={CalendarDays} label={translate('interviews')} to="/interviews" />
      <BottomNavigationItem icon={CircleHelp} label={translate('questions')} to="/questions" />
      <BottomNavigationItem icon={Settings} label={translate('settings')} to="/settings" />
    </BottomNav>
  )
}

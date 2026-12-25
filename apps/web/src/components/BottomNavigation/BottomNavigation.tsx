import { CalendarDays, CircleHelp, Settings } from 'lucide-react'
import { BottomNav } from '@trameset/canut/bottom-nav'
import { BottomNavigationItem } from './BottomNavigationItem.tsx'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function BottomNavigation(): JSX.Element {
  const { t: translate } = useTranslation()

  return (
    <BottomNav aria-label={translate('nav.mobileLabel')}>
      <BottomNavigationItem
        icon={CalendarDays}
        label={translate('nav.interviews')}
        to="/interviews"
      />
      <BottomNavigationItem icon={CircleHelp} label={translate('nav.questions')} to="/questions" />
      <BottomNavigationItem icon={Settings} label={translate('nav.settings')} to="/settings" />
    </BottomNav>
  )
}

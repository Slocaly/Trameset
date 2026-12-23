import { CalendarDays, CircleHelp, Settings } from 'lucide-react'
import { Sidebar as CanutSidebar } from '@trameset/canut/sidebar'
import type { JSX } from 'react'
import { NavigationItem } from './NavigationItem.tsx'
import { SidebarFooter } from '@trameset/canut/sidebar-footer'
import { SidebarLogo } from './SidebarLogo.tsx'
import { useTranslation } from 'react-i18next'

export function Sidebar(): JSX.Element {
  const { t: translate } = useTranslation()

  return (
    <CanutSidebar aria-label={translate('nav.label')}>
      <SidebarLogo />
      <NavigationItem icon={CalendarDays} label={translate('nav.interviews')} to="/interviews" />
      <NavigationItem icon={CircleHelp} label={translate('nav.questions')} to="/questions" />
      <SidebarFooter>
        <NavigationItem icon={Settings} label={translate('nav.settings')} to="/settings" />
      </SidebarFooter>
    </CanutSidebar>
  )
}

import { CalendarDays, CircleHelp } from 'lucide-react'
import { Sidebar as CanutSidebar } from '@trameset/canut/sidebar'
import type { JSX } from 'react'
import { NavigationItem } from './NavigationItem.tsx'
import { SidebarFooter } from '@trameset/canut/sidebar-footer'
import { SidebarLogo } from './SidebarLogo.tsx'
import { ThemeToggle } from './ThemeToggle.tsx'
import { useTranslation } from 'react-i18next'

export function Sidebar(): JSX.Element {
  const { t: translate } = useTranslation()

  return (
    <CanutSidebar aria-label={translate('nav.label')}>
      <SidebarLogo />
      <NavigationItem icon={CalendarDays} label={translate('nav.interviews')} to="/interviews" />
      <NavigationItem icon={CircleHelp} label={translate('nav.questions')} to="/questions" />
      <SidebarFooter>
        <ThemeToggle />
      </SidebarFooter>
    </CanutSidebar>
  )
}

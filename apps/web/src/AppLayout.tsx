import { CalendarDays, CircleHelp, Settings } from 'lucide-react'
import { Link, Outlet } from '@tanstack/react-router'
import type { JSX } from 'react'
import { Sidebar } from '@trameset/canut/sidebar'
import { SidebarFooter } from '@trameset/canut/sidebar-footer'
import { SidebarItem } from '@trameset/canut/sidebar-item'
import { createElement } from 'react'
import logoDarkUrl from './assets/trameset-logo-dark.svg'
import logoUrl from './assets/trameset-logo.svg'
import { useTranslation } from 'react-i18next'

const interviewsLink = createElement(Link, { to: '/interviews' })
const questionsLink = createElement(Link, { to: '/questions' })
const settingsLink = createElement(Link, { to: '/settings' })

export function AppLayout(): JSX.Element {
  const { t: translate } = useTranslation()

  const logo = (
    <div className="mb-4 px-3 py-2">
      <Link aria-label={translate('nav.home')} to="/">
        <img alt="" className="h-8 w-auto dark:hidden" src={logoUrl} />
        <img alt="" className="hidden h-8 w-auto dark:block" src={logoDarkUrl} />
      </Link>
    </div>
  )

  const footer = (
    <SidebarFooter>
      <SidebarItem as={settingsLink}>
        <Settings aria-hidden="true" size={18} />
        {translate('nav.settings')}
      </SidebarItem>
    </SidebarFooter>
  )

  const sidebar = (
    <Sidebar aria-label={translate('nav.label')}>
      {logo}
      <SidebarItem as={interviewsLink}>
        <CalendarDays aria-hidden="true" size={18} />
        {translate('nav.interviews')}
      </SidebarItem>
      <SidebarItem as={questionsLink}>
        <CircleHelp aria-hidden="true" size={18} />
        {translate('nav.questions')}
      </SidebarItem>
      {footer}
    </Sidebar>
  )

  return (
    <div className="flex h-screen bg-canvas text-fg">
      {sidebar}
      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}

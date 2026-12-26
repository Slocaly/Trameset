import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import logoDarkUrl from './trameset-logo-dark.svg'
import logoUrl from './trameset-logo.svg'
import { useTranslation } from 'react-i18next'

export function SidebarLogo(): JSX.Element {
  const { t: translate } = useTranslation('navigation')

  return (
    <div className="mb-4 px-3 py-2">
      <Link aria-label={translate('home')} to="/">
        <img alt="" className="h-8 w-auto dark:hidden" src={logoUrl} />
        <img alt="" className="hidden h-8 w-auto dark:block" src={logoDarkUrl} />
      </Link>
    </div>
  )
}

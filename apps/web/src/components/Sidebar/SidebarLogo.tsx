import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export function SidebarLogo(): JSX.Element {
  const { t: translate } = useTranslation()

  return (
    <div className="mb-4 px-3 py-2">
      <Link aria-label={translate('nav.home')} to="/">
        <span className="text-lg font-semibold">Trameset</span>
      </Link>
    </div>
  )
}

import { ArrowLeft } from 'lucide-react'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

interface GroupHeaderProps {
  readonly name: string
}

export function GroupHeader({ name }: GroupHeaderProps): JSX.Element {
  const { t: translate } = useTranslation('questions')

  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2 text-fg-muted">
        <ArrowLeft aria-hidden="true" size={16} />
        <Link to="/questions">{translate('group.back')}</Link>
      </div>
      <h1 className="text-2xl font-semibold">{name}</h1>
    </div>
  )
}

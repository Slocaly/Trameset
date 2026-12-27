import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

interface RootCardProps {
  readonly label: string
}

export function RootCard({ label }: RootCardProps): JSX.Element {
  const { t } = useTranslation('questions')

  return (
    <div className="rounded-lg shadow-md ring-2 ring-accent">
      <Card variant="muted">
        <p className="text-xs font-semibold tracking-wide text-accent uppercase">
          {t('group.root')}
        </p>
        <CardTitle level="h2">{label}</CardTitle>
      </Card>
    </div>
  )
}

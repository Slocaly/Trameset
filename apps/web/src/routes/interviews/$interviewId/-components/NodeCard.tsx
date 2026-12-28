import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import type { NodeKind } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface NodeCardProps {
  readonly kind: NodeKind | 'root'
  readonly label: string
}

export function NodeCard({ kind, label }: NodeCardProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <div className="flex-1 rounded-lg text-center shadow-md ring-2 ring-accent">
      <Card>
        <p className="text-xs font-semibold tracking-wide text-accent uppercase">
          {t(`page.kind.${kind}`)}
        </p>
        <CardTitle aria-live="polite" level="h2">
          {label}
        </CardTitle>
      </Card>
    </div>
  )
}

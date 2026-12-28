import { CardDescription } from '@trameset/canut/card-description'
import type { JSX } from 'react'
import type { NodeKind } from '#src/routes/questions/-db/node.collection.ts'
import { RatingMark } from './RatingMark.tsx'
import { useTranslation } from 'react-i18next'

interface NodeDetailsProps {
  readonly childCount: number
  readonly kind: NodeKind
  readonly rating?: string | undefined
}

export function NodeDetails({ childCount, kind, rating }: NodeDetailsProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <CardDescription>
      <span className="flex flex-wrap gap-x-4">
        {kind === 'group' && <span>{t('page.items', { count: childCount })}</span>}
        {kind === 'question' && rating !== undefined && <RatingMark rating={rating} />}
        {kind === 'question' && childCount > 0 && (
          <span>{t('page.followUps', { count: childCount })}</span>
        )}
      </span>
    </CardDescription>
  )
}

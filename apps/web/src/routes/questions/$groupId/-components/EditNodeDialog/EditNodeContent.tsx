import { eq, useLiveQuery } from '@tanstack/react-db'
import { EditNodeForm } from './EditNodeForm.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface EditNodeContentProps {
  readonly nodeId: string
  readonly onDone: () => void
}

export function EditNodeContent({ nodeId, onDone }: EditNodeContentProps): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: node, isLoading } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .where(({ node: row }) => eq(row.id, nodeId))
      .findOne(),
  )

  if (isLoading || !node) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  return <EditNodeForm node={node} onSaved={onDone} />
}

import { Button } from '@trameset/canut/button'
import type { JSX } from 'react'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { subtreeIds } from '#src/routes/questions/-db/subtree-ids.ts'
import { useLiveQuery } from '@tanstack/react-db'
import { useTranslation } from 'react-i18next'

interface DeleteNodeConfirmationProps {
  readonly onDone: () => void
  readonly nodeId: string
}

export function DeleteNodeConfirmation({
  onDone,
  nodeId,
}: DeleteNodeConfirmationProps): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: questions } = useLiveQuery((query) => query.from({ question: nodeCollection }))
  const ids = subtreeIds(questions, nodeId)
  const branches = ids.filter((id) => id !== nodeId).length

  const confirm = (): void => {
    nodeCollection.delete(ids)
    onDone()
  }

  return (
    <div className="grid gap-4">
      <p>{branches === 0 ? t('delete.alone') : t('delete.withBranches', { count: branches })}</p>
      <div className="flex justify-end gap-2">
        <Button onClick={onDone} variant="secondary">
          {t('delete.cancel')}
        </Button>
        <Button onClick={confirm}>{t('delete.confirm')}</Button>
      </div>
    </div>
  )
}

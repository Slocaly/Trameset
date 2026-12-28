import { Dialog } from '@trameset/canut/dialog'
import type { DroppedNode } from '#src/routes/questions/$groupId/-components/GroupCanvas/drop.ts'
import type { JSX } from 'react'
import { NewNodeForm } from './NewNodeForm.tsx'
import { useTranslation } from 'react-i18next'

interface NewNodeDialogProps {
  readonly drop: DroppedNode
  readonly onClose: () => void
}

export function NewNodeDialog({ drop, onClose }: NewNodeDialogProps): JSX.Element {
  const { t } = useTranslation('questions')

  const changeOpen = (open: boolean): void => {
    if (!open) {
      onClose()
    }
  }

  return (
    <Dialog
      onOpenChange={changeOpen}
      open
      title={t('question.dialogTitle', { parent: drop.parentLabel })}
    >
      <NewNodeForm
        groupId={drop.groupId}
        onCreated={onClose}
        parentId={drop.parentId}
        position={drop.position}
      />
    </Dialog>
  )
}

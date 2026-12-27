import { Dialog } from '@trameset/canut/dialog'
import type { DroppedQuestion } from '#src/components/GroupCanvas/drop.ts'
import type { JSX } from 'react'
import { NewQuestionForm } from './NewQuestionForm.tsx'
import { useTranslation } from 'react-i18next'

interface DroppedQuestionDialogProps {
  readonly drop: DroppedQuestion
  readonly onClose: () => void
}

export function DroppedQuestionDialog({ drop, onClose }: DroppedQuestionDialogProps): JSX.Element {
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
      title={t('question.title', { parent: drop.parentLabel })}
    >
      <NewQuestionForm
        groupId={drop.groupId}
        onCreated={onClose}
        origin={drop.origin}
        parentId={drop.parentId}
        position={drop.position}
        side={drop.side}
      />
    </Dialog>
  )
}

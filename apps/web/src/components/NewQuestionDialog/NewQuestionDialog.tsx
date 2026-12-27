import type { QuestionPosition, QuestionSide } from '#src/db/question.collection.ts'
import { Button } from '@trameset/canut/button'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { NewQuestionForm } from './NewQuestionForm.tsx'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface NewQuestionDialogProps {
  readonly groupId: string
  readonly origin: QuestionPosition
  readonly parentId: string | undefined
  readonly parentLabel: string
  readonly side: QuestionSide
}

export function NewQuestionDialog({
  groupId,
  origin,
  parentId,
  parentLabel,
  side,
}: NewQuestionDialogProps): JSX.Element {
  const { t } = useTranslation('questions')
  const [open, setOpen] = useState(false)

  const openDialog = (): void => {
    setOpen(true)
  }

  const closeDialog = (): void => {
    setOpen(false)
  }

  return (
    <>
      <Button
        aria-label={t(`question.add.${side}`, { parent: parentLabel })}
        onClick={openDialog}
        size="sm"
        variant="secondary"
      >
        <Plus aria-hidden="true" size={16} />
      </Button>
      <Dialog
        onOpenChange={setOpen}
        open={open}
        title={t('question.title', { parent: parentLabel })}
      >
        <NewQuestionForm
          groupId={groupId}
          onCreated={closeDialog}
          origin={origin}
          parentId={parentId}
          side={side}
        />
      </Dialog>
    </>
  )
}

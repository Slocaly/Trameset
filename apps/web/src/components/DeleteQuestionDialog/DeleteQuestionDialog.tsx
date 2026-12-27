import { Button } from '@trameset/canut/button'
import { DeleteQuestionConfirmation } from './DeleteQuestionConfirmation.tsx'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface DeleteQuestionDialogProps {
  readonly label: string
  readonly questionId: string
}

export function DeleteQuestionDialog({
  label,
  questionId,
}: DeleteQuestionDialogProps): JSX.Element {
  const { t } = useTranslation('questions')
  const [open, setOpen] = useState(false)

  const openDialog = (): void => {
    setOpen(true)
  }

  const closeDialog = (): void => {
    setOpen(false)
  }

  return (
    <div className="nopan flex justify-end">
      <Button
        aria-label={t('delete.trigger', { question: label })}
        onClick={openDialog}
        size="sm"
        variant="ghost"
      >
        <Trash2 aria-hidden="true" size={16} />
      </Button>
      <Dialog onOpenChange={setOpen} open={open} title={t('delete.title', { question: label })}>
        <DeleteQuestionConfirmation onDone={closeDialog} questionId={questionId} />
      </Dialog>
    </div>
  )
}

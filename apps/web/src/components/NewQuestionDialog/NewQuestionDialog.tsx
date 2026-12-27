import { Button } from '@trameset/canut/button'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { NewQuestionForm } from './NewQuestionForm.tsx'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface NewQuestionDialogProps {
  readonly groupId: string
  readonly parentId: string | undefined
  readonly parentLabel: string
}

export function NewQuestionDialog({
  groupId,
  parentId,
  parentLabel,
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
        aria-label={t('question.triggerFor', { parent: parentLabel })}
        onClick={openDialog}
        size="sm"
        variant="ghost"
      >
        <Plus aria-hidden="true" size={16} />
        {t('question.trigger')}
      </Button>
      <Dialog
        onOpenChange={setOpen}
        open={open}
        title={t('question.title', { parent: parentLabel })}
      >
        <NewQuestionForm groupId={groupId} onCreated={closeDialog} parentId={parentId} />
      </Dialog>
    </>
  )
}

import { Button } from '@trameset/canut/button'
import { DeleteNodeConfirmation } from './DeleteNodeConfirmation.tsx'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface DeleteNodeDialogProps {
  readonly label: string
  readonly nodeId: string
}

export function DeleteNodeDialog({ label, nodeId }: DeleteNodeDialogProps): JSX.Element {
  const { t } = useTranslation('questions')
  const [open, setOpen] = useState(false)

  const openDialog = (): void => {
    setOpen(true)
  }

  const closeDialog = (): void => {
    setOpen(false)
  }

  return (
    <div className="nodrag nopan">
      <Button
        aria-label={t('delete.trigger', { question: label })}
        onClick={openDialog}
        size="sm"
        variant="ghost"
      >
        <Trash2 aria-hidden="true" size={16} />
      </Button>
      <Dialog onOpenChange={setOpen} open={open} title={t('delete.title', { question: label })}>
        <DeleteNodeConfirmation onDone={closeDialog} nodeId={nodeId} />
      </Dialog>
    </div>
  )
}

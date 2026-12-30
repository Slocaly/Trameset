import { Button } from '@trameset/canut/button'
import { Dialog } from '@trameset/canut/dialog'
import { EditNodeContent } from './EditNodeContent.tsx'
import type { JSX } from 'react'
import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface EditNodeDialogProps {
  readonly label: string
  readonly nodeId: string
}

export function EditNodeDialog({ label, nodeId }: EditNodeDialogProps): JSX.Element {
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
        aria-label={t('edit.trigger', { node: label })}
        onClick={openDialog}
        size="sm"
        variant="ghost"
      >
        <Pencil aria-hidden="true" size={16} />
      </Button>
      <Dialog onOpenChange={setOpen} open={open} title={t('edit.title', { node: label })}>
        <EditNodeContent nodeId={nodeId} onDone={closeDialog} />
      </Dialog>
    </div>
  )
}

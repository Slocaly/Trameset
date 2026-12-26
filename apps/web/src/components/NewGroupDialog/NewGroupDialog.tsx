import { Button } from '@trameset/canut/button'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { NewGroupForm } from './NewGroupForm.tsx'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function NewGroupDialog(): JSX.Element {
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
      <Button onClick={openDialog}>{t('new.trigger')}</Button>
      <Dialog onOpenChange={setOpen} open={open} title={t('new.title')}>
        <NewGroupForm onCreated={closeDialog} />
      </Dialog>
    </>
  )
}

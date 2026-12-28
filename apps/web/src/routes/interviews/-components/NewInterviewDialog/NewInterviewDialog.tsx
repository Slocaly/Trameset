import { Button } from '@trameset/canut/button'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { NewInterviewForm } from './NewInterviewForm.tsx'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function NewInterviewDialog(): JSX.Element {
  const { t } = useTranslation('interviews')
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
        <NewInterviewForm onCreated={closeDialog} />
      </Dialog>
    </>
  )
}

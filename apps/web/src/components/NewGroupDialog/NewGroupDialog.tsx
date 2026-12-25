import { useCallback, useState } from 'react'
import { Button } from '@trameset/canut/button'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { NewGroupForm } from './NewGroupForm.tsx'
import { useTranslation } from 'react-i18next'

export function NewGroupDialog(): JSX.Element {
  const { t: translate } = useTranslation()
  const [open, setOpen] = useState(false)

  const openDialog = useCallback((): void => {
    setOpen(true)
  }, [])

  const closeDialog = useCallback((): void => {
    setOpen(false)
  }, [])

  return (
    <>
      <Button onClick={openDialog}>{translate('pages.questions.new.trigger')}</Button>
      <Dialog onOpenChange={setOpen} open={open} title={translate('pages.questions.new.title')}>
        <NewGroupForm onCreated={closeDialog} />
      </Dialog>
    </>
  )
}

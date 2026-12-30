import { Button } from '@trameset/canut/button'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

interface FinishDialogProps {
  readonly interviewId: string
  readonly onOpenChange: (open: boolean) => void
  readonly open: boolean
}

export function FinishDialog({ interviewId, onOpenChange, open }: FinishDialogProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const navigate = useNavigate()

  const cancel = (): void => {
    onOpenChange(false)
  }

  const confirm = (): void => {
    interviewCollection.update(interviewId, (interview) => {
      interview.status = 'finished'
    })
    void navigate({ to: '/interviews' })
  }

  return (
    <Dialog
      description={t('page.finish.description')}
      onOpenChange={onOpenChange}
      open={open}
      title={t('page.finish.title')}
    >
      <div className="flex justify-end gap-2">
        <Button onClick={cancel} variant="secondary">
          {t('page.finish.cancel')}
        </Button>
        <Button onClick={confirm}>{t('page.finish.confirm')}</Button>
      </div>
    </Dialog>
  )
}

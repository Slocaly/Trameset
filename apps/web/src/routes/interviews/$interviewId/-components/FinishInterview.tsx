import { Button } from '@trameset/canut/button'
import { Check } from 'lucide-react'
import { FinishDialog } from './FinishDialog.tsx'
import type { JSX } from 'react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface FinishInterviewProps {
  readonly finished: boolean
  readonly interviewId: string
}

export function FinishInterview({ finished, interviewId }: FinishInterviewProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const [finishing, setFinishing] = useState(false)
  const finish = (): void => {
    setFinishing(true)
  }

  return (
    <>
      <Button
        aria-label={t('page.finish.action')}
        disabled={finished}
        onClick={finish}
        variant="secondary"
      >
        <Check aria-hidden="true" size={16} />
      </Button>
      <FinishDialog interviewId={interviewId} onOpenChange={setFinishing} open={finishing} />
    </>
  )
}

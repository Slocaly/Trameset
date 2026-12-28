import { Check } from 'lucide-react'
import type { JSX } from 'react'
import { ToolbarButton } from '@trameset/canut/toolbar-button'
import { useTranslation } from 'react-i18next'

interface FinishButtonProps {
  readonly disabled: boolean
  readonly onFinish: () => void
}

export function FinishButton({ disabled, onFinish }: FinishButtonProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <ToolbarButton disabled={disabled} label={t('page.finish.action')} onClick={onFinish}>
      <Check aria-hidden="true" />
    </ToolbarButton>
  )
}

import { FIT_VIEW } from './fit-view.ts'
import type { JSX } from 'react'
import { Scan } from 'lucide-react'
import { ToolbarButton } from '@trameset/canut/toolbar-button'
import { useReactFlow } from '@xyflow/react'
import { useTransition } from 'react'
import { useTranslation } from 'react-i18next'

export function RecenterButton(): JSX.Element {
  const { t } = useTranslation('interviews')
  const { fitView } = useReactFlow()
  const [, startTransition] = useTransition()
  const recenter = (): void => {
    startTransition(async () => {
      await fitView(FIT_VIEW)
    })
  }

  return (
    <ToolbarButton label={t('page.recenter')} onClick={recenter}>
      <Scan aria-hidden="true" />
    </ToolbarButton>
  )
}

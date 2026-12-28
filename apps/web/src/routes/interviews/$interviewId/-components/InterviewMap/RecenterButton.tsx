import { FIT_VIEW } from './fit-view.ts'
import type { JSX } from 'react'
import { Scan } from 'lucide-react'
import { ToolbarButton } from '@trameset/canut/toolbar-button'
import { useReactFlow } from '@xyflow/react'
import { useTranslation } from 'react-i18next'

export function RecenterButton(): JSX.Element {
  const { t } = useTranslation('interviews')
  const { fitView } = useReactFlow()
  const recenter = (): void => {
    void fitView(FIT_VIEW)
  }

  return (
    <ToolbarButton label={t('page.recenter')} onClick={recenter}>
      <Scan aria-hidden="true" />
    </ToolbarButton>
  )
}

import { tooltipPopupStyles, tooltipPositionerStyles } from './TooltipPopup.styles.ts'
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import type { ReactElement } from 'react'

interface TooltipPopupProps {
  readonly content: string
}

export function TooltipPopup({ content }: TooltipPopupProps): ReactElement {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner className={tooltipPositionerStyles} sideOffset={6}>
        <BaseTooltip.Popup className={tooltipPopupStyles}>{content}</BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
}

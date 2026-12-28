import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import type { ReactElement } from 'react'
import { TooltipPopup } from './TooltipPopup.tsx'

export interface TooltipProps {
  readonly content: string
  readonly defaultOpen?: boolean | undefined
  readonly open?: boolean | undefined
  readonly side?: 'bottom' | 'left' | 'right' | 'top' | undefined
  readonly trigger: ReactElement
}

export function Tooltip({ content, side, trigger, ...props }: TooltipProps): ReactElement {
  return (
    <BaseTooltip.Root {...props}>
      <BaseTooltip.Trigger render={trigger} />
      <TooltipPopup content={content} side={side} />
    </BaseTooltip.Root>
  )
}

import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import type { ReactElement } from 'react'
import { TooltipPopup } from './TooltipPopup.tsx'

export interface TooltipProps {
  readonly content: string
  readonly defaultOpen?: boolean | undefined
  readonly open?: boolean | undefined
  readonly trigger: ReactElement
}

export function Tooltip({ content, trigger, ...props }: TooltipProps): ReactElement {
  return (
    <BaseTooltip.Root {...props}>
      <BaseTooltip.Trigger render={trigger} />
      <TooltipPopup content={content} />
    </BaseTooltip.Root>
  )
}

import type { ReactElement, ReactNode } from 'react'
import {
  collapsibleIconStyles,
  collapsiblePanelStyles,
  collapsibleStyles,
  collapsibleTriggerStyles,
} from './Collapsible.styles.ts'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'

export interface CollapsibleProps {
  readonly children: ReactNode
  readonly label: string
  readonly onOpenChange: (open: boolean) => void
  readonly open: boolean
}

export function Collapsible({
  children,
  label,
  onOpenChange,
  open,
}: CollapsibleProps): ReactElement {
  const trigger = (
    <BaseCollapsible.Trigger className={collapsibleTriggerStyles}>
      {label}
      <svg aria-hidden="true" className={collapsibleIconStyles} viewBox="0 0 16 16">
        <path d="M4 6l4 4 4-4" />
      </svg>
    </BaseCollapsible.Trigger>
  )

  return (
    <BaseCollapsible.Root className={collapsibleStyles} onOpenChange={onOpenChange} open={open}>
      {trigger}
      <BaseCollapsible.Panel className={collapsiblePanelStyles}>{children}</BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  )
}

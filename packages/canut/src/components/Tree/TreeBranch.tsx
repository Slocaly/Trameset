import type { ReactElement, ReactNode } from 'react'
import {
  treeItemGroupStyles,
  treeItemIconStyles,
  treeItemRowStyles,
  treeItemToggleStyles,
} from './TreeItem.styles.ts'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'

interface TreeBranchProps {
  readonly action: ReactElement
  readonly children: ReactNode
  readonly onOpenChange: (open: boolean) => void
  readonly open: boolean
  readonly toggleLabel: string
}

const BRANCH = <li />
const GROUP = <ul />
const CHEVRON_PATH = <path d="M6 4l4 4-4 4" />

export function TreeBranch({
  action,
  children,
  onOpenChange,
  open,
  toggleLabel,
}: TreeBranchProps): ReactElement {
  const chevron = (
    <svg aria-hidden="true" className={treeItemIconStyles} viewBox="0 0 16 16">
      {CHEVRON_PATH}
    </svg>
  )

  const row = (
    <div className={treeItemRowStyles}>
      <BaseCollapsible.Trigger aria-label={toggleLabel} className={treeItemToggleStyles}>
        {chevron}
      </BaseCollapsible.Trigger>
      {action}
    </div>
  )

  return (
    <BaseCollapsible.Root onOpenChange={onOpenChange} open={open} render={BRANCH}>
      {row}
      <BaseCollapsible.Panel className={treeItemGroupStyles} render={GROUP}>
        {children}
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  )
}

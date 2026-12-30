import type { HTMLAttributes, ReactElement, ReactNode } from 'react'
import { treeItemActionStyles, treeItemRowStyles, treeItemSpacerStyles } from './TreeItem.styles.ts'
import { TreeBranch } from './TreeBranch.tsx'
import { useRender } from '@base-ui/react/use-render'

type TreeItemBranchProps =
  | {
      readonly children?: never
      readonly onOpenChange?: never
      readonly open?: never
      readonly toggleLabel?: never
    }
  | {
      readonly children: ReactNode
      readonly onOpenChange: (open: boolean) => void
      readonly open: boolean
      readonly toggleLabel: string
    }

export type TreeItemProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'className' | 'style'> &
  TreeItemBranchProps & {
    readonly as?: ReactElement | undefined
    readonly label: string
  }

export function TreeItem({
  as,
  children,
  label,
  onOpenChange,
  open,
  toggleLabel,
  ...props
}: TreeItemProps): ReactElement {
  const action = useRender({
    defaultTagName: 'button',
    props: {
      type: as ? undefined : 'button',
      ...props,
      children: label,
      className: treeItemActionStyles,
    },
    render: as,
  })

  if (children === undefined) {
    return (
      <li className={treeItemRowStyles}>
        <span aria-hidden="true" className={treeItemSpacerStyles} />
        {action}
      </li>
    )
  }

  return (
    <TreeBranch action={action} onOpenChange={onOpenChange} open={open} toggleLabel={toggleLabel}>
      {children}
    </TreeBranch>
  )
}

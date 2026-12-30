import type { HTMLAttributes, ReactElement, Ref } from 'react'
import { treeItemIconStyles, treeItemSpacerStyles, treeItemStyles } from './TreeItem.styles.ts'
import { useMemo } from 'react'

type TreeItemProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> & {
  readonly ref?: Ref<HTMLDivElement> | undefined
}

const CHEVRON_PATH = <path d="M6 4l4 4-4 4" />
const TOP_LEVEL = 1
const BASE_STEPS = 1
const STEPS_PER_LEVEL = 4

function TreeItem({ children, ...props }: TreeItemProps): ReactElement {
  const depth = (props['aria-level'] ?? TOP_LEVEL) - TOP_LEVEL
  const indent = useMemo(
    () => ({
      paddingInlineStart: `calc(var(--spacing) * ${BASE_STEPS + depth * STEPS_PER_LEVEL})`,
    }),
    [depth],
  )

  const chevron = (
    <svg aria-hidden="true" className={treeItemIconStyles} viewBox="0 0 16 16">
      {CHEVRON_PATH}
    </svg>
  )

  return (
    <div role="treeitem" {...props} className={treeItemStyles} style={indent}>
      {props['aria-expanded'] === undefined ? (
        <span aria-hidden="true" className={treeItemSpacerStyles} />
      ) : (
        chevron
      )}
      {children}
    </div>
  )
}

export { TreeItem }
export type { TreeItemProps }

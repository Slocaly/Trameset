import type { HTMLAttributes, Ref } from 'react'
import { hotkeysCoreFeature, syncDataLoaderFeature } from '@headless-tree/core'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useTree as useHeadlessTree } from '@headless-tree/react'

interface TreeNode {
  readonly childIds?: readonly string[] | undefined
  readonly name: string
}

interface TreeOptions {
  readonly expanded: ReadonlySet<string>
  readonly nodes: Readonly<Record<string, TreeNode>>
  readonly onAction?: ((id: string) => void) | undefined
  readonly onExpandedChange: (expanded: ReadonlySet<string>) => void
  readonly rootId: string
}

type TreeElementProps = HTMLAttributes<HTMLDivElement> & {
  readonly ref?: Ref<HTMLDivElement> | undefined
}

interface TreeRow {
  readonly id: string
  readonly name: string
  readonly props: TreeElementProps
}

interface TreeHandle {
  readonly containerProps: TreeElementProps
  readonly items: readonly TreeRow[]
}

function useTree({ expanded, nodes, onAction, onExpandedChange, rootId }: TreeOptions): TreeHandle {
  'use no memo'

  const expandedItems = useMemo(() => [...expanded], [expanded])
  const shape = JSON.stringify(nodes)
  const builtShape = useRef(shape)
  const tree = useHeadlessTree<string>({
    dataLoader: {
      getChildren: (id) => [...(nodes[id]?.childIds ?? [])],
      getItem: (id) => nodes[id]?.name ?? '',
    },
    features: [syncDataLoaderFeature, hotkeysCoreFeature],
    getItemName: (item) => item.getItemData(),
    isItemFolder: (item) => Boolean(nodes[item.getId()]?.childIds?.length),
    onPrimaryAction: (item) => onAction?.(item.getId()),
    rootItemId: rootId,
    setExpandedItems: (update) => {
      onExpandedChange(new Set(typeof update === 'function' ? update(expandedItems) : update))
    },
    state: { expandedItems },
  })

  useLayoutEffect(() => {
    if (builtShape.current !== shape) {
      builtShape.current = shape
      tree.rebuildTree()
    }
  })

  return {
    containerProps: tree.getContainerProps(),
    items: tree
      .getItems()
      .map((item) => ({ id: item.getId(), name: item.getItemName(), props: item.getProps() })),
  }
}

export { useTree }
export type { TreeElementProps, TreeHandle, TreeNode, TreeOptions, TreeRow }

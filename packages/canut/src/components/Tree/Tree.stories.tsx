import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Tree } from './Tree.tsx'
import { TreeItem } from './TreeItem.tsx'
import type { TreeNode } from './use-tree.ts'
import { useState } from 'react'
import { useTree } from './use-tree.ts'

const NODES: Record<string, TreeNode> = {
  caching: { childIds: ['eviction', 'stampede'], name: 'Caching' },
  databases: { name: 'Databases' },
  deck: { childIds: ['caching', 'databases'], name: 'Deck' },
  eviction: { name: 'How does eviction work?' },
  stampede: { name: 'What is a cache stampede?' },
}

function Render(): ReactElement {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set<string>())
  const tree = useTree({ expanded, nodes: NODES, onExpandedChange: setExpanded, rootId: 'deck' })

  return (
    <Tree aria-label="Deck" tree={tree}>
      {tree.items.map((item) => (
        <TreeItem item={item} key={item.id}>
          {item.name}
        </TreeItem>
      ))}
    </Tree>
  )
}

const meta = {
  component: Tree,
  parameters: {
    docs: {
      description: {
        component:
          'A foldable hierarchy, browsed with the arrow keys. `useTree` takes the nodes by id, the expanded ids and how to change them, and `onAction` for a chosen node. Give its result to Tree, and each of its items to a TreeItem. `aria-current` highlights an item. It cannot be restyled.',
      },
    },
    layout: 'padded',
  },
  render: Render,
  title: 'Navigation/Tree',
} satisfies Meta<typeof Tree>

export default meta

export const Playground: StoryObj<typeof Tree> = {}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { hotkeysCoreFeature, syncDataLoaderFeature } from '@headless-tree/core'
import type { ReactElement } from 'react'
import { Tree } from './Tree.tsx'
import { TreeItem } from './TreeItem.tsx'
import { useTree } from '@headless-tree/react'

const NAMES: Record<string, string> = {
  caching: 'Caching',
  databases: 'Databases',
  eviction: 'How does eviction work?',
  stampede: 'What is a cache stampede?',
}

const CHILDREN: Record<string, string[]> = {
  caching: ['eviction', 'stampede'],
  deck: ['caching', 'databases'],
}

function Render(): ReactElement {
  const tree = useTree<string>({
    dataLoader: {
      getChildren: (itemId) => CHILDREN[itemId] ?? [],
      getItem: (itemId) => NAMES[itemId] ?? itemId,
    },
    features: [syncDataLoaderFeature, hotkeysCoreFeature],
    getItemName: (item) => item.getItemData(),
    isItemFolder: (item) => item.getId() in CHILDREN,
    rootItemId: 'deck',
  })

  return (
    <Tree {...tree.getContainerProps('Deck')}>
      {tree.getItems().map((item) => (
        <TreeItem {...item.getProps()} key={item.getId()}>
          {item.getItemName()}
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
          'The look of a foldable hierarchy. It holds no state: give Tree the container props of a Headless Tree instance, and each TreeItem the props of one item. That brings unfolding, arrow keys and ARIA. `aria-current` highlights an item. It cannot be restyled.',
      },
    },
    layout: 'padded',
  },
  render: Render,
  title: 'Navigation/Tree',
} satisfies Meta<typeof Tree>

export default meta

export const Playground: StoryObj<typeof Tree> = {}

import { hotkeysCoreFeature, syncDataLoaderFeature } from '@headless-tree/core'
import { render, screen, waitFor } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Tree } from './Tree.tsx'
import { TreeItem } from './TreeItem.tsx'
import { useTree } from '@headless-tree/react'
import userEvent from '@testing-library/user-event'

function Deck(): ReactElement {
  const tree = useTree<string>({
    dataLoader: {
      getChildren: (itemId) => (itemId === 'deck' ? ['Caching'] : ['Eviction']),
      getItem: (itemId) => itemId,
    },
    features: [syncDataLoaderFeature, hotkeysCoreFeature],
    getItemName: (item) => item.getItemData(),
    isItemFolder: (item) => item.getId() === 'Caching',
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

describe('tree', () => {
  it('unfolds a branch on click', async () => {
    expect.hasAssertions()

    render(<Deck />)

    expect(screen.queryByRole('treeitem', { name: 'Eviction' })).toBeNull()

    await userEvent.click(screen.getByRole('treeitem', { name: 'Caching' }))

    expect(screen.getByRole('treeitem', { name: 'Eviction' })).toBeDefined()
  })

  it('is browsed with the arrow keys', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Deck />)

    await user.tab()
    await user.keyboard('{ArrowRight}{ArrowDown}')

    await waitFor(() => {
      expect(document.activeElement).toBe(screen.getByRole('treeitem', { name: 'Eviction' }))
    })
  })
})

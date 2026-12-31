import { render, screen, waitFor } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Tree } from './Tree.tsx'
import { TreeItem } from './TreeItem.tsx'
import type { TreeNode } from './use-tree.ts'
import { useState } from 'react'
import { useTree } from './use-tree.ts'
import userEvent from '@testing-library/user-event'

const onAction = vi.fn<(id: string) => void>()
const FOLDED: readonly string[] = []
const UNFOLDED: readonly string[] = ['caching']

interface DeckProps {
  readonly child?: string
  readonly unfolded?: readonly string[]
}

function Deck({ child = 'Eviction', unfolded = FOLDED }: DeckProps): ReactElement {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set(unfolded))
  const nodes: Record<string, TreeNode> = {
    caching: { childIds: ['child'], name: 'Caching' },
    child: { name: child },
    deck: { childIds: ['caching'], name: 'Deck' },
  }
  const tree = useTree({
    expanded,
    nodes,
    onAction,
    onExpandedChange: setExpanded,
    rootId: 'deck',
  })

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

describe('tree', () => {
  it('unfolds a branch on click and reports the chosen node', async () => {
    expect.hasAssertions()

    render(<Deck />)

    expect(screen.queryByRole('treeitem', { name: 'Eviction' })).toBeNull()

    await userEvent.click(screen.getByRole('treeitem', { name: 'Caching' }))
    await userEvent.click(screen.getByRole('treeitem', { name: 'Eviction' }))

    expect(onAction).toHaveBeenLastCalledWith('child')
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

  it('shows the nodes its parent changes', () => {
    expect.hasAssertions()

    const { rerender } = render(<Deck unfolded={UNFOLDED} />)
    rerender(<Deck child="Stampede" unfolded={UNFOLDED} />)

    expect(screen.getByRole('treeitem', { name: 'Stampede' })).toBeDefined()
  })
})

import { render, screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Tree } from './Tree.tsx'
import { TreeItem } from './TreeItem.tsx'
import { useState } from 'react'
import userEvent from '@testing-library/user-event'

const onClick = vi.fn<() => void>()

function Deck(): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Tree aria-label="Deck">
      <TreeItem label="Caching" onOpenChange={setOpen} open={open} toggleLabel="Unfold Caching">
        <TreeItem label="Eviction" onClick={onClick} />
      </TreeItem>
    </Tree>
  )
}

describe('tree', () => {
  it('unfolds a branch on demand and runs the chosen item', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Deck />)

    expect(screen.queryByRole('button', { name: 'Eviction' })).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Unfold Caching' }))
    await user.click(screen.getByRole('button', { name: 'Eviction' }))

    expect(onClick).toHaveBeenCalledWith(expect.anything())
  })
})

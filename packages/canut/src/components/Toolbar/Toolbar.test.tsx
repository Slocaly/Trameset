import { render, screen } from '@testing-library/react'
import { Toolbar } from './Toolbar.tsx'
import { ToolbarButton } from './ToolbarButton.tsx'
import userEvent from '@testing-library/user-event'

const onClick = vi.fn<() => void>()

function renderToolbar(orientation?: 'vertical'): void {
  render(
    <Toolbar aria-label="Actions" orientation={orientation}>
      <ToolbarButton label="Add" onClick={onClick}>
        +
      </ToolbarButton>
      <ToolbarButton label="Delete" disabled onClick={onClick}>
        -
      </ToolbarButton>
    </Toolbar>,
  )
}

describe('toolbar', () => {
  beforeEach(() => {
    onClick.mockClear()
  })

  it('names the group and each of its actions', () => {
    expect.hasAssertions()

    renderToolbar()

    expect(screen.getByRole('toolbar', { name: 'Actions' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'Add' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDefined()
  })

  it('shows the label of a hovered action', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderToolbar()

    expect(screen.queryByText('Add')).toBeNull()

    await user.hover(screen.getByRole('button', { name: 'Add' }))

    await expect(screen.findByText('Add')).resolves.toBeDefined()
  })

  it('runs an action, but not a disabled one', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderToolbar()

    await user.click(screen.getByRole('button', { name: 'Delete' }))

    expect(onClick).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(onClick).toHaveBeenCalledOnce()
  })
})

describe('toolbar keyboard', () => {
  it('moves between actions with the arrow keys', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderToolbar()

    await user.tab()
    await user.keyboard('{ArrowRight}')

    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Delete' }))
  })

  it('moves down a vertical toolbar with the down arrow', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderToolbar('vertical')

    await user.tab()
    await user.keyboard('{ArrowDown}')

    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Delete' }))
  })
})

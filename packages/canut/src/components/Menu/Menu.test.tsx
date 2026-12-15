import { render, screen } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import { Menu } from './Menu.tsx'
import { MenuItem } from './MenuItem.tsx'
import userEvent from '@testing-library/user-event'

const trigger = <Button>Actions</Button>
const onClick = vi.fn<() => void>()
const renameItem = <MenuItem onClick={onClick}>Rename</MenuItem>
const disabledItem = (
  <MenuItem disabled onClick={onClick}>
    Rename
  </MenuItem>
)

describe('menu', () => {
  beforeEach(() => {
    onClick.mockClear()
  })

  it('stays closed until its trigger is pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Menu trigger={trigger}>{renameItem}</Menu>)

    expect(screen.queryByRole('menu')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Actions' }))

    await expect(screen.findByRole('menuitem', { name: 'Rename' })).resolves.toBeDefined()
  })

  it('runs the item and closes when an item is chosen', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Menu defaultOpen trigger={trigger}>
        {renameItem}
      </Menu>,
    )
    await user.click(screen.getByRole('menuitem', { name: 'Rename' }))

    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('does not run a disabled item', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Menu defaultOpen trigger={trigger}>
        {disabledItem}
      </Menu>,
    )
    await user.click(screen.getByRole('menuitem', { name: 'Rename' }))

    expect(onClick).not.toHaveBeenCalled()
  })
})

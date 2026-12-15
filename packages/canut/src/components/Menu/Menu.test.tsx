import { render, screen } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import { Menu } from './Menu.tsx'
import userEvent from '@testing-library/user-event'

const trigger = <Button>Actions</Button>
const onSelect = vi.fn<() => void>()
const actions = [{ label: 'Rename', onSelect }]
const disabledActions = [{ disabled: true, label: 'Rename', onSelect }]

describe('menu', () => {
  beforeEach(() => {
    onSelect.mockClear()
  })

  it('stays closed until its trigger is pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Menu actions={actions} trigger={trigger} />)

    expect(screen.queryByRole('menu')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Actions' }))

    await expect(screen.findByRole('menuitem', { name: 'Rename' })).resolves.toBeDefined()
  })

  it('runs the action and closes when an item is chosen', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Menu actions={actions} defaultOpen trigger={trigger} />)
    await user.click(screen.getByRole('menuitem', { name: 'Rename' }))

    expect(onSelect).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('does not run a disabled action', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Menu actions={disabledActions} defaultOpen trigger={trigger} />)
    await user.click(screen.getByRole('menuitem', { name: 'Rename' }))

    expect(onSelect).not.toHaveBeenCalled()
  })
})

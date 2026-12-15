import { render, screen } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import { Tooltip } from './Tooltip.tsx'
import userEvent from '@testing-library/user-event'

const trigger = <Button>Delete</Button>

describe('tooltip', () => {
  it('stays hidden until its trigger is hovered', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Tooltip content="Delete this interview" trigger={trigger} />)

    expect(screen.queryByText('Delete this interview')).toBeNull()

    await user.hover(screen.getByRole('button', { name: 'Delete' }))

    await expect(screen.findByText('Delete this interview')).resolves.toBeDefined()
  })

  it('shows its content when open', () => {
    expect.hasAssertions()

    render(<Tooltip content="Delete this interview" defaultOpen trigger={trigger} />)

    expect(screen.getByText('Delete this interview')).toBeDefined()
  })
})

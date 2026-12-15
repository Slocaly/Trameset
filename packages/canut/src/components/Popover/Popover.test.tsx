import { render, screen } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import { Popover } from './Popover.tsx'
import userEvent from '@testing-library/user-event'

const trigger = <Button>Rating guide</Button>

describe('popover', () => {
  it('stays closed until its trigger is pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Popover title="Rating guide" trigger={trigger}>
        Strong yes means you would hire today.
      </Popover>,
    )

    expect(screen.queryByRole('dialog')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Rating guide' }))

    await expect(screen.findByRole('dialog', { name: 'Rating guide' })).resolves.toBeDefined()
  })

  it('shows its description and content', () => {
    expect.hasAssertions()

    render(
      <Popover defaultOpen description="Pick the closest." title="Rating guide" trigger={trigger}>
        Strong yes means you would hire today.
      </Popover>,
    )

    expect(screen.getByText('Pick the closest.')).toBeDefined()
    expect(screen.getByText('Strong yes means you would hire today.')).toBeDefined()
  })

  it('reports that it closes when Escape is pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onOpenChange = vi.fn<(open: boolean) => void>()
    render(
      <Popover defaultOpen onOpenChange={onOpenChange} title="Rating guide" trigger={trigger}>
        Strong yes means you would hire today.
      </Popover>,
    )
    await user.keyboard('{Escape}')

    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything())
  })
})

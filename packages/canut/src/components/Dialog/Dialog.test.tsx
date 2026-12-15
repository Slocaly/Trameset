import { render, screen } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import { Dialog } from './Dialog.tsx'
import userEvent from '@testing-library/user-event'

const trigger = <Button>Delete</Button>

describe('dialog', () => {
  it('stays closed until its trigger is pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Dialog title="Delete interview" trigger={trigger}>
        This cannot be undone.
      </Dialog>,
    )

    expect(screen.queryByRole('dialog')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Delete' }))

    await expect(screen.findByRole('dialog', { name: 'Delete interview' })).resolves.toBeDefined()
  })

  it('shows its description and content', () => {
    expect.hasAssertions()

    render(
      <Dialog defaultOpen description="Notes are kept for 30 days." title="Delete interview">
        This cannot be undone.
      </Dialog>,
    )

    expect(screen.getByText('Notes are kept for 30 days.')).toBeDefined()
    expect(screen.getByText('This cannot be undone.')).toBeDefined()
  })

  it('reports that it closes when the close button is pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onOpenChange = vi.fn<(open: boolean) => void>()
    render(
      <Dialog defaultOpen onOpenChange={onOpenChange} title="Delete interview">
        This cannot be undone.
      </Dialog>,
    )
    await user.click(screen.getByRole('button', { name: 'Close' }))

    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything())
  })
})

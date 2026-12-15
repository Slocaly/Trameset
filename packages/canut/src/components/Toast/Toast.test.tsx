import { render, screen, waitFor } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import type { ReactElement } from 'react'
import { ToastProvider } from './Toast.tsx'
import { useCallback } from 'react'
import { useToast } from './use-toast.ts'
import userEvent from '@testing-library/user-event'

function SaveButton(): ReactElement {
  const { show } = useToast()
  const handleClick = useCallback(() => {
    show({ description: 'Notes are kept for 30 days.', title: 'Interview saved' })
  }, [show])

  return <Button onClick={handleClick}>Save</Button>
}

const app = (
  <ToastProvider>
    <SaveButton />
  </ToastProvider>
)

describe('toast', () => {
  it('shows nothing until a toast is shown', () => {
    expect.hasAssertions()

    render(app)

    expect(screen.queryByText('Interview saved')).toBeNull()
  })

  it('shows the title and description of a toast that is shown', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(app)
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await expect(screen.findByText('Interview saved')).resolves.toBeDefined()
    expect(screen.getByText('Notes are kept for 30 days.')).toBeDefined()
  })

  it('removes a toast when it is closed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(app)
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await user.hover(await screen.findByRole('dialog'))
    await user.click(await screen.findByRole('button', { name: 'Close notification' }))

    await waitFor(() => {
      expect(screen.queryByText('Interview saved')).toBeNull()
    })
  })
})

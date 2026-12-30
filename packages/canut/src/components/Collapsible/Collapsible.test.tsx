import { render, screen } from '@testing-library/react'
import { Collapsible } from './Collapsible.tsx'
import type { ReactElement } from 'react'
import { useState } from 'react'
import userEvent from '@testing-library/user-event'

function Answer(): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Collapsible label="Expected answer" onOpenChange={setOpen} open={open}>
      A protocol
    </Collapsible>
  )
}

describe('collapsible', () => {
  it('shows its content on demand and hides it again', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Answer />)
    const trigger = screen.getByRole('button', { name: 'Expected answer' })

    expect(screen.queryByText('A protocol')).toBeNull()

    await user.click(trigger)

    expect(screen.getByText('A protocol')).toBeDefined()

    await user.click(trigger)

    expect(screen.queryByText('A protocol')).toBeNull()
  })
})

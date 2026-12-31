import { render, screen, waitFor } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import { Drawer } from './Drawer.tsx'
import type { ReactElement } from 'react'
import { useState } from 'react'
import userEvent from '@testing-library/user-event'

const trigger = <Button>Outline</Button>

function Panel(): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Drawer onOpenChange={setOpen} open={open} title="Deck outline" trigger={trigger}>
      Caching
    </Drawer>
  )
}

describe('drawer', () => {
  it('opens from its trigger and closes from its button', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Panel />)

    expect(screen.queryByRole('dialog')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Outline' }))

    await expect(screen.findByRole('dialog', { name: 'Deck outline' })).resolves.toBeDefined()

    await user.click(screen.getByRole('button', { name: 'Close' }))

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })
})

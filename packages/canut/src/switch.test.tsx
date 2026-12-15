import { render, screen } from '@testing-library/react'
import { Switch } from './switch.tsx'
import userEvent from '@testing-library/user-event'

describe('switch', () => {
  it('turns on when pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Switch aria-label="Share notes" />)
    const control = screen.getByRole('switch', { name: 'Share notes' })
    await user.click(control)

    expect(control.getAttribute('aria-checked')).toBe('true')
  })

  it('does not change when disabled', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Switch aria-label="Share notes" disabled />)
    const control = screen.getByRole('switch', { name: 'Share notes' })
    await user.click(control)

    expect(control.getAttribute('aria-checked')).toBe('false')
  })
})

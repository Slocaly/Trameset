import { render, screen } from '@testing-library/react'
import { Checkbox } from './checkbox.tsx'
import userEvent from '@testing-library/user-event'

describe('checkbox', () => {
  it('reports the new checked state when pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onCheckedChange = vi.fn<(checked: boolean) => void>()
    render(<Checkbox aria-label="Strong yes" onCheckedChange={onCheckedChange} />)
    await user.click(screen.getByRole('checkbox', { name: 'Strong yes' }))

    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
  })

  it('is named by its visible label and toggles when the label is pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onCheckedChange = vi.fn<(checked: boolean) => void>()
    render(<Checkbox label="Strong yes" onCheckedChange={onCheckedChange} />)
    await user.click(screen.getByText('Strong yes'))

    expect(screen.getByRole('checkbox', { name: 'Strong yes' })).toBeDefined()
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
  })

  it('does not change when disabled', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onCheckedChange = vi.fn<(checked: boolean) => void>()
    render(<Checkbox aria-label="Strong yes" disabled onCheckedChange={onCheckedChange} />)
    await user.click(screen.getByRole('checkbox', { name: 'Strong yes' }))

    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('shows the mixed state when indeterminate', () => {
    expect.hasAssertions()

    render(<Checkbox aria-label="Strong yes" indeterminate />)

    expect(screen.getByRole('checkbox', { name: 'Strong yes' }).getAttribute('aria-checked')).toBe(
      'mixed',
    )
  })
})

import { render, screen } from '@testing-library/react'
import { Select } from './Select.tsx'
import userEvent from '@testing-library/user-event'

const options = [
  { label: 'Strong yes', value: 'strong-yes' },
  { label: 'Maybe', value: 'maybe' },
  { disabled: true, label: 'No hire', value: 'no-hire' },
]

describe('select', () => {
  it('is named by its aria-label and shows the placeholder', () => {
    expect.hasAssertions()

    render(<Select aria-label="Decision" options={options} placeholder="Choose" />)

    expect(screen.getByRole('combobox', { name: 'Decision' }).textContent).toContain('Choose')
  })

  it('shows the label of the selected option', () => {
    expect.hasAssertions()

    render(<Select aria-label="Decision" defaultValue="maybe" options={options} />)

    expect(screen.getByRole('combobox', { name: 'Decision' }).textContent).toContain('Maybe')
  })

  it('reports the chosen value', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onValueChange = vi.fn<(value: string) => void>()
    render(<Select aria-label="Decision" onValueChange={onValueChange} options={options} />)
    await user.click(screen.getByRole('combobox', { name: 'Decision' }))
    await user.click(await screen.findByRole('option', { name: 'Maybe' }))

    expect(onValueChange).toHaveBeenCalledWith('maybe')
  })

  it('does not choose a disabled option', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onValueChange = vi.fn<(value: string) => void>()
    render(<Select aria-label="Decision" onValueChange={onValueChange} options={options} />)
    await user.click(screen.getByRole('combobox', { name: 'Decision' }))
    await user.click(await screen.findByRole('option', { name: 'No hire' }))

    expect(onValueChange).not.toHaveBeenCalled()
  })
})

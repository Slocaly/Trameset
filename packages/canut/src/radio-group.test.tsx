import { render, screen } from '@testing-library/react'
import { RadioGroup } from './radio-group.tsx'
import userEvent from '@testing-library/user-event'

const options = [
  { label: 'Strong yes', value: 'strong-yes' },
  { label: 'Maybe', value: 'maybe' },
  { disabled: true, label: 'No hire', value: 'no-hire' },
]

describe('radio group', () => {
  it('names the group with its legend and lists every option', () => {
    expect.hasAssertions()

    render(<RadioGroup legend="Decision" options={options} />)

    expect(screen.getByRole('radiogroup', { name: 'Decision' })).toBeDefined()
    expect(screen.getAllByRole('radio')).toHaveLength(options.length)
  })

  it('reports the chosen value', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onValueChange = vi.fn<(value: string) => void>()
    render(<RadioGroup legend="Decision" onValueChange={onValueChange} options={options} />)
    await user.click(screen.getByRole('radio', { name: 'Maybe' }))

    expect(onValueChange).toHaveBeenCalledWith('maybe', expect.anything())
  })

  it('does not choose a disabled option', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onValueChange = vi.fn<(value: string) => void>()
    render(<RadioGroup legend="Decision" onValueChange={onValueChange} options={options} />)
    await user.click(screen.getByRole('radio', { name: 'No hire' }))

    expect(onValueChange).not.toHaveBeenCalled()
  })
})

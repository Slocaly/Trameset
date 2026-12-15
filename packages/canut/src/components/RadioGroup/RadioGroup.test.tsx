import { render, screen } from '@testing-library/react'
import { RadioGroup } from './RadioGroup.tsx'
import { RadioOption } from './RadioOption.tsx'
import userEvent from '@testing-library/user-event'

const OPTION_COUNT = 3
const onValueChange = vi.fn<(value: string) => void>()
const options = (
  <>
    <RadioOption value="strong-yes">Strong yes</RadioOption>
    <RadioOption value="maybe">Maybe</RadioOption>
    <RadioOption disabled value="no-hire">
      No hire
    </RadioOption>
  </>
)

describe('radio group', () => {
  beforeEach(() => {
    onValueChange.mockClear()
  })

  it('names the group with its legend and lists every option', () => {
    expect.hasAssertions()

    render(<RadioGroup legend="Decision">{options}</RadioGroup>)

    expect(screen.getByRole('radiogroup', { name: 'Decision' })).toBeDefined()
    expect(screen.getAllByRole('radio')).toHaveLength(OPTION_COUNT)
  })

  it('reports the chosen value', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <RadioGroup legend="Decision" onValueChange={onValueChange}>
        {options}
      </RadioGroup>,
    )
    await user.click(screen.getByRole('radio', { name: 'Maybe' }))

    expect(onValueChange).toHaveBeenCalledWith('maybe', expect.anything())
  })

  it('does not choose a disabled option', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <RadioGroup legend="Decision" onValueChange={onValueChange}>
        {options}
      </RadioGroup>,
    )
    await user.click(screen.getByRole('radio', { name: 'No hire' }))

    expect(onValueChange).not.toHaveBeenCalled()
  })
})

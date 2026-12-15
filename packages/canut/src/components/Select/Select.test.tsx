import { render, screen } from '@testing-library/react'
import { Select } from './Select.tsx'
import { SelectOption } from './SelectOption.tsx'
import userEvent from '@testing-library/user-event'

const onValueChange = vi.fn<(value: string) => void>()
const options = (
  <>
    <SelectOption value="strong-yes">Strong yes</SelectOption>
    <SelectOption value="maybe">Maybe</SelectOption>
    <SelectOption disabled value="no-hire">
      No hire
    </SelectOption>
  </>
)

describe('select', () => {
  beforeEach(() => {
    onValueChange.mockClear()
  })

  it('is named by its aria-label and shows the placeholder', () => {
    expect.hasAssertions()

    render(
      <Select aria-label="Decision" placeholder="Choose">
        {options}
      </Select>,
    )

    expect(screen.getByRole('combobox', { name: 'Decision' }).textContent).toContain('Choose')
  })

  it('shows the label of the selected option', () => {
    expect.hasAssertions()

    render(
      <Select aria-label="Decision" defaultValue="maybe">
        {options}
      </Select>,
    )

    expect(screen.getByRole('combobox', { name: 'Decision' }).textContent).toContain('Maybe')
  })
})

describe('select choosing', () => {
  beforeEach(() => {
    onValueChange.mockClear()
  })

  it('reports the chosen value', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Select aria-label="Decision" onValueChange={onValueChange}>
        {options}
      </Select>,
    )
    await user.click(screen.getByRole('combobox', { name: 'Decision' }))
    await user.click(await screen.findByRole('option', { name: 'Maybe' }))

    expect(onValueChange).toHaveBeenCalledWith('maybe')
  })

  it('does not choose a disabled option', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Select aria-label="Decision" onValueChange={onValueChange}>
        {options}
      </Select>,
    )
    await user.click(screen.getByRole('combobox', { name: 'Decision' }))
    await user.click(await screen.findByRole('option', { name: 'No hire' }))

    expect(onValueChange).not.toHaveBeenCalled()
  })
})

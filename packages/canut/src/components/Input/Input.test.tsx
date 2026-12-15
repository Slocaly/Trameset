import { render, screen } from '@testing-library/react'
import { Input } from './Input.tsx'
import userEvent from '@testing-library/user-event'

describe('input', () => {
  it('renders a text box with its label', () => {
    expect.hasAssertions()

    render(<Input aria-label="Candidate" />)

    expect(screen.getByRole('textbox', { name: 'Candidate' })).toBeDefined()
  })

  it('reports typed values', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onValueChange = vi.fn<(value: string) => void>()
    render(<Input aria-label="Candidate" onValueChange={onValueChange} />)
    await user.type(screen.getByRole('textbox', { name: 'Candidate' }), 'Ada')

    expect(onValueChange).toHaveBeenLastCalledWith('Ada', expect.anything())
  })
})

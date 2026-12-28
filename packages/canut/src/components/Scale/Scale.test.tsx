import { render, screen } from '@testing-library/react'
import { Scale } from './Scale.tsx'
import { ScaleItem } from './ScaleItem.tsx'
import userEvent from '@testing-library/user-event'

const onValueChange = vi.fn<(value: string) => void>()

function renderScale(): void {
  render(
    <Scale aria-label="Answer" onValueChange={onValueChange}>
      <ScaleItem value="good" variant="success">
        Good
      </ScaleItem>
      <ScaleItem value="weak" variant="danger">
        Weak
      </ScaleItem>
    </Scale>,
  )
}

function pressed(name: string): string | null {
  return screen.getByRole('button', { name }).getAttribute('aria-pressed')
}

describe('scale', () => {
  beforeEach(() => {
    onValueChange.mockClear()
  })

  it('starts with nothing picked under its name', () => {
    expect.hasAssertions()

    renderScale()

    expect(screen.getByRole('group', { name: 'Answer' })).toBeDefined()
    expect(pressed('Good')).toBe('false')
    expect(pressed('Weak')).toBe('false')
  })

  it('picks a dot and reports its value', async () => {
    expect.hasAssertions()

    renderScale()
    await userEvent.click(screen.getByRole('button', { name: 'Weak' }))

    expect(pressed('Weak')).toBe('true')
    expect(onValueChange).toHaveBeenLastCalledWith('weak')
  })

  it('clears the pick when the chosen dot is clicked again', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderScale()
    await user.click(screen.getByRole('button', { name: 'Good' }))
    await user.click(screen.getByRole('button', { name: 'Good' }))

    expect(pressed('Good')).toBe('false')
    expect(onValueChange).toHaveBeenLastCalledWith('')
  })

  it('moves down the dots with the arrow keys', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderScale()
    await user.tab()
    await user.keyboard('{ArrowDown} ')

    expect(pressed('Weak')).toBe('true')
  })
})

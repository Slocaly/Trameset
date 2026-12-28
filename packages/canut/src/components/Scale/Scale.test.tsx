import { render, screen } from '@testing-library/react'
import { useCallback, useState } from 'react'
import type { ReactElement } from 'react'
import { Scale } from './Scale.tsx'
import { ScaleItem } from './ScaleItem.tsx'
import type { ScaleProps } from './Scale.tsx'
import userEvent from '@testing-library/user-event'

const onValueChange = vi.fn<(value: string) => void>()

function AnswerScale({ variant }: Pick<ScaleProps, 'variant'>): ReactElement {
  const [value, setValue] = useState('')

  const changeValue = useCallback((chosen: string): void => {
    setValue(chosen)
    onValueChange(chosen)
  }, [])

  return (
    <Scale aria-label="Answer" onValueChange={changeValue} value={value} variant={variant}>
      <ScaleItem value="good" variant="success">
        Good
      </ScaleItem>
      <ScaleItem value="weak" variant="danger">
        Weak
      </ScaleItem>
    </Scale>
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

    render(<AnswerScale />)

    expect(screen.getByRole('group', { name: 'Answer' })).toBeDefined()
    expect(pressed('Good')).toBe('false')
    expect(pressed('Weak')).toBe('false')
  })

  it('picks a dot and reports its value', async () => {
    expect.hasAssertions()

    render(<AnswerScale />)
    await userEvent.click(screen.getByRole('button', { name: 'Weak' }))

    expect(pressed('Weak')).toBe('true')
    expect(onValueChange).toHaveBeenLastCalledWith('weak')
  })

  it('clears the pick when the chosen dot is clicked again', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<AnswerScale />)
    await user.click(screen.getByRole('button', { name: 'Good' }))
    await user.click(screen.getByRole('button', { name: 'Good' }))

    expect(pressed('Good')).toBe('false')
    expect(onValueChange).toHaveBeenLastCalledWith('')
  })

  it('moves down the dots with the arrow keys', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<AnswerScale />)
    await user.tab()
    await user.keyboard('{ArrowDown} ')

    expect(pressed('Weak')).toBe('true')
  })
})

describe('horizontal scale', () => {
  it('moves along the row with the arrow keys when horizontal', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<AnswerScale variant="horizontal" />)
    await user.tab()
    await user.keyboard('{ArrowRight} ')

    expect(pressed('Weak')).toBe('true')
  })
})

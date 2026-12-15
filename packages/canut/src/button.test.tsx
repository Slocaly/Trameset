import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Button } from './button.tsx'

describe('button', () => {
  it('renders a button with its name', () => {
    expect.hasAssertions()

    render(<Button>Save</Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toBeDefined()
  })

  it('calls onClick when pressed', () => {
    expect.hasAssertions()

    const onClick = vi.fn<() => void>()
    render(<Button onClick={onClick}>Save</Button>)
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', () => {
    expect.hasAssertions()

    const onClick = vi.fn<() => void>()
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('styles each variant differently', () => {
    expect.hasAssertions()

    render(
      <>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </>,
    )
    const buttons = screen.getAllByRole('button')
    const classNames = new Set(buttons.map((button) => button.getAttribute('class')))

    expect(classNames.size).toBe(buttons.length)
  })
})

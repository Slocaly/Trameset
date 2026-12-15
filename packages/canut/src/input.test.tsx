import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Input } from './input.tsx'

describe('input', () => {
  it('renders a text box with its label', () => {
    expect.hasAssertions()

    render(<Input aria-label="Candidate" />)

    expect(screen.getByRole('textbox', { name: 'Candidate' })).toBeDefined()
  })

  it('reports typed values', () => {
    expect.hasAssertions()

    const onValueChange = vi.fn<(value: string) => void>()
    render(<Input aria-label="Candidate" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Candidate' }), {
      target: { value: 'Ada' },
    })

    expect(onValueChange).toHaveBeenCalledWith('Ada', expect.anything())
  })
})

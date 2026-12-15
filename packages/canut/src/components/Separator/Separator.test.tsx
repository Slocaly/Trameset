import { render, screen } from '@testing-library/react'
import { Separator } from './Separator.tsx'

describe('separator', () => {
  it('is a horizontal separator by default', () => {
    expect.hasAssertions()

    render(<Separator />)

    expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe('horizontal')
  })

  it('can be vertical', () => {
    expect.hasAssertions()

    render(<Separator orientation="vertical" />)

    expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe('vertical')
  })
})

import { render, screen } from '@testing-library/react'
import { Progress } from './Progress.tsx'

describe('progress', () => {
  it('is named and reports its value', () => {
    expect.hasAssertions()

    render(<Progress aria-label="Upload" value={40} />)

    expect(screen.getByRole('progressbar', { name: 'Upload' }).getAttribute('aria-valuenow')).toBe(
      '40',
    )
  })

  it('reports no value while it is indeterminate', () => {
    expect.hasAssertions()

    render(<Progress aria-label="Upload" />)

    expect(
      screen.getByRole('progressbar', { name: 'Upload' }).getAttribute('aria-valuenow'),
    ).toBeNull()
  })

  it('counts against its maximum', () => {
    expect.hasAssertions()

    render(<Progress aria-label="Questions" max={10} value={4} />)

    expect(
      screen.getByRole('progressbar', { name: 'Questions' }).getAttribute('aria-valuemax'),
    ).toBe('10')
  })
})

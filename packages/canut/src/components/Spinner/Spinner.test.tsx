import { render, screen } from '@testing-library/react'
import { Spinner } from './Spinner.tsx'

describe('spinner', () => {
  it('announces what is loading', () => {
    expect.hasAssertions()

    render(<Spinner aria-label="Loading interviews" />)

    expect(screen.getByRole('status', { name: 'Loading interviews' })).toBeDefined()
  })
})

import { render, screen } from '@testing-library/react'
import { LoadingState } from './LoadingState.tsx'

describe('loading state', () => {
  it('announces what is loading and shows it', () => {
    expect.hasAssertions()

    render(<LoadingState>Loading interviews</LoadingState>)

    expect(screen.getByRole('status', { name: 'Loading interviews' })).toBeDefined()
    expect(screen.getByText('Loading interviews', { ignore: 'output' })).toBeDefined()
  })
})

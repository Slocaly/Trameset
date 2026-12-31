import { render, screen } from '@testing-library/react'
import { Badge } from './Badge.tsx'

describe('badge', () => {
  it('shows its content', () => {
    expect.hasAssertions()

    render(<Badge variant="danger">3</Badge>)

    expect(screen.getByText('3')).toBeDefined()
  })
})

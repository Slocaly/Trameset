import { render, screen } from '@testing-library/react'
import { Card } from './Card.tsx'
import { CardDescription } from './CardDescription.tsx'
import { CardTitle } from './CardTitle.tsx'

describe('card', () => {
  it('shows its title as a heading of the chosen level, with its description and content', () => {
    expect.hasAssertions()

    render(
      <Card>
        <CardTitle level="h2">System design</CardTitle>
        <CardDescription>45 minutes, with Priya.</CardDescription>
        Notes go here.
      </Card>,
    )

    expect(screen.getByRole('heading', { level: 2, name: 'System design' })).toBeDefined()
    expect(screen.getByText('45 minutes, with Priya.')).toBeDefined()
    expect(screen.getByText('Notes go here.')).toBeDefined()
  })

  it('has a different look when muted', () => {
    expect.hasAssertions()

    const { container } = render(<Card variant="muted">Body</Card>)
    const defaultCard = render(<Card>Body</Card>).container

    expect(container.firstElementChild?.className).not.toBe(
      defaultCard.firstElementChild?.className,
    )
  })
})

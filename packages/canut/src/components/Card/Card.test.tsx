import { render, screen } from '@testing-library/react'
import { Card } from './Card.tsx'
import { CardDescription } from './CardDescription.tsx'
import { CardTitle } from './CardTitle.tsx'
import { createElement } from 'react'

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

  it('can be rendered as another element, such as a list item', () => {
    expect.hasAssertions()

    const item = createElement('li')
    render(
      <ul>
        <Card as={item}>
          <CardTitle level="h2">System design</CardTitle>
        </Card>
      </ul>,
    )

    expect(screen.getByRole('listitem')).toBeDefined()
  })
})

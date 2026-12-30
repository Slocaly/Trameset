import { render, screen } from '@testing-library/react'
import { List } from './List.tsx'
import { ListItem } from './ListItem.tsx'
import { createElement } from 'react'
import userEvent from '@testing-library/user-event'

describe('list', () => {
  it('runs the action of the chosen item', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onClick = vi.fn<() => void>()
    render(
      <List aria-label="Topics">
        <ListItem description="3 questions" onClick={onClick}>
          Caching
        </ListItem>
      </List>,
    )
    await user.click(screen.getByRole('button', { name: /Caching.*3 questions/u }))

    expect(screen.getByRole('list', { name: 'Topics' })).toBeDefined()
    expect(onClick).toHaveBeenCalledWith(expect.anything())
  })

  it('renders an item as the element it is given', () => {
    expect.hasAssertions()

    const link = createElement('a', { href: '/caching' })
    render(
      <List aria-label="Topics">
        <ListItem as={link}>Caching</ListItem>
      </List>,
    )

    expect(screen.getByRole('link', { name: 'Caching' }).getAttribute('href')).toBe('/caching')
  })
})

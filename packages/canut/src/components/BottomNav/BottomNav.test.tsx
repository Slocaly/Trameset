import { render, screen } from '@testing-library/react'
import { BottomNav } from './BottomNav.tsx'
import { BottomNavItem } from './BottomNavItem.tsx'
import { createElement } from 'react'

describe('bottom nav', () => {
  it('lists its items as links and marks the current page', () => {
    expect.hasAssertions()

    render(
      <BottomNav aria-label="Main">
        <BottomNavItem href="/interviews" aria-current="page">
          Interviews
        </BottomNavItem>
        <BottomNavItem href="/questions">Questions</BottomNavItem>
      </BottomNav>,
    )

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeDefined()
    expect(screen.getByRole('link', { current: 'page', name: 'Interviews' })).toBeDefined()
    expect(screen.getByRole('link', { name: 'Questions' }).getAttribute('href')).toBe('/questions')
  })

  it('renders an item as the element it is given', () => {
    expect.hasAssertions()

    const link = createElement('a', { href: '/settings' })
    render(
      <BottomNav aria-label="Main">
        <BottomNavItem as={link}>Settings</BottomNavItem>
      </BottomNav>,
    )

    expect(screen.getByRole('link', { name: 'Settings' }).getAttribute('href')).toBe('/settings')
  })
})

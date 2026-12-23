import { render, screen } from '@testing-library/react'
import { Sidebar } from './Sidebar.tsx'
import { SidebarFooter } from './SidebarFooter.tsx'
import { SidebarItem } from './SidebarItem.tsx'
import { createElement } from 'react'

describe('sidebar', () => {
  it('lists its items as links and marks the current page', () => {
    expect.hasAssertions()

    render(
      <Sidebar aria-label="Main">
        <SidebarItem href="/interviews" aria-current="page">
          Interviews
        </SidebarItem>
        <SidebarItem href="/questions">Questions</SidebarItem>
        <SidebarFooter>
          <SidebarItem href="/settings">Settings</SidebarItem>
        </SidebarFooter>
      </Sidebar>,
    )

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeDefined()
    expect(screen.getByRole('link', { current: 'page', name: 'Interviews' })).toBeDefined()
    expect(screen.getByRole('link', { name: 'Questions' }).getAttribute('href')).toBe('/questions')
    expect(screen.getByRole('link', { name: 'Settings' }).getAttribute('href')).toBe('/settings')
  })

  it('renders an item as the element it is given', () => {
    expect.hasAssertions()

    const link = createElement('a', { href: '/interviews' })
    render(
      <Sidebar aria-label="Main">
        <SidebarItem as={link}>Interviews</SidebarItem>
      </Sidebar>,
    )

    expect(screen.getByRole('link', { name: 'Interviews' }).getAttribute('href')).toBe(
      '/interviews',
    )
  })
})

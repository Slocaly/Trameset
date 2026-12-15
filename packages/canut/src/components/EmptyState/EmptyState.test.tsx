import { render, screen } from '@testing-library/react'
import { Button } from '@trameset/canut/button'
import { EmptyState } from './EmptyState.tsx'
import { EmptyStateDescription } from './EmptyStateDescription.tsx'
import { EmptyStateTitle } from './EmptyStateTitle.tsx'

describe('empty state', () => {
  it('shows its title as a heading of the chosen level, its description and its action', () => {
    expect.hasAssertions()

    render(
      <EmptyState>
        <EmptyStateTitle level="h2">No interviews yet</EmptyStateTitle>
        <EmptyStateDescription>Create one to start taking notes.</EmptyStateDescription>
        <Button>New interview</Button>
      </EmptyState>,
    )

    expect(screen.getByRole('heading', { level: 2, name: 'No interviews yet' })).toBeDefined()
    expect(screen.getByText('Create one to start taking notes.')).toBeDefined()
    expect(screen.getByRole('button', { name: 'New interview' })).toBeDefined()
  })
})

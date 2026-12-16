import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { EmptyState } from './EmptyState.tsx'
import { EmptyStateDescription } from './EmptyStateDescription.tsx'
import { EmptyStateTitle } from './EmptyStateTitle.tsx'
import type { ReactElement } from 'react'

const meta = {
  component: EmptyState,
  decorators: [
    (Story): ReactElement => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'What to show where a list or a page has nothing in it yet. Put an EmptyStateTitle first, with the heading level that fits the page, then a short EmptyStateDescription that says what goes here, then one Button for the next step. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <EmptyState {...args}>
      <EmptyStateTitle level="h3">No interviews yet</EmptyStateTitle>
      <EmptyStateDescription>
        Create one to start taking notes and rating the candidate.
      </EmptyStateDescription>
      <Button>New interview</Button>
    </EmptyState>
  ),
  title: 'Empty state',
} satisfies Meta<typeof EmptyState>

export default meta

export const Playground: StoryObj<typeof EmptyState> = {}

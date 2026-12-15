import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card.tsx'
import { CardDescription } from './CardDescription.tsx'
import { CardTitle } from './CardTitle.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: {
    children: { control: false },
    variant: { control: 'inline-radio', options: ['default', 'muted'] },
  },
  args: {
    children: (
      <>
        <CardTitle level="h3">System design</CardTitle>
        <CardDescription>45 minutes, with Priya.</CardDescription>
        <p className="text-sm">Strong on trade-offs, thin on failure handling.</p>
      </>
    ),
    variant: 'default',
  },
  component: Card,
  decorators: [
    (Story): ReactElement => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'A surface that groups related content. Put a CardTitle first, with the heading level that fits the page, then an optional CardDescription, then anything else. The muted variant is for a card inside another card or on a bordered area. It cannot be restyled.',
      },
    },
  },
  title: 'Card',
} satisfies Meta<typeof Card>

export default meta

export const Playground: StoryObj<typeof meta> = {}

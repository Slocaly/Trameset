import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './Spinner.tsx'

const meta = {
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { 'aria-label': 'Loading', size: 'md' },
  component: Spinner,
  parameters: {
    docs: {
      description: {
        component:
          'A turning ring that says something is loading and nothing else can be done yet. It needs an aria-label that says what is loading. It stops turning for people who ask their system for less motion. For a task with a known amount done, use a Progress. It cannot be restyled.',
      },
    },
  },
  title: 'Spinner',
} satisfies Meta<typeof Spinner>

export default meta

export const Playground: StoryObj<typeof meta> = {}

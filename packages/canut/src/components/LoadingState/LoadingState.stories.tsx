import type { Meta, StoryObj } from '@storybook/react-vite'
import { LoadingState } from './LoadingState.tsx'

const meta = {
  argTypes: {
    children: { control: 'text' },
  },
  args: { children: 'Loading interviews' },
  component: LoadingState,
  parameters: {
    docs: {
      description: {
        component:
          'What to show in place of a list or a page while its content is being fetched: a spinner and a short line that says what is loading. Screen readers announce the line once. For a task with a known amount done, use a Progress. It cannot be restyled.',
      },
    },
  },
  title: 'Loading state',
} satisfies Meta<typeof LoadingState>

export default meta

export const Playground: StoryObj<typeof meta> = {}

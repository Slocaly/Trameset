import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './Progress.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: {
    value: { control: { max: 100, min: 0, type: 'range' } },
  },
  args: { 'aria-label': 'Upload', value: 40 },
  component: Progress,
  decorators: [
    (Story): ReactElement => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'A bar that shows how far a task has got. It needs an aria-label that names the task. Pass a value for a known amount, out of 100 unless max is set, or leave it out when the amount is not known, which shows a pulsing bar. For a wait with no end in sight, use a Spinner. It cannot be restyled.',
      },
    },
  },
  title: 'Progress',
} satisfies Meta<typeof Progress>

export default meta

export const Playground: StoryObj<typeof meta> = {}

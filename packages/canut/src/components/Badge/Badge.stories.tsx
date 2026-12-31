import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: {
    variant: { control: 'inline-radio', options: ['neutral', 'danger'] },
  },
  args: {
    variant: 'danger',
  },
  component: Badge,
  parameters: {
    docs: {
      description: {
        component:
          'A small count beside a label, such as the questions left to ask in a tab. Use the danger variant while something is waiting, and neutral once there is nothing left. The number carries the meaning, so the color is never the only cue.',
      },
    },
  },
  render: ({ variant }): ReactElement => <Badge variant={variant}>3</Badge>,
  title: 'Badge',
} satisfies Meta<typeof Badge>

export default meta

export const Playground: StoryObj<typeof Badge> = {}

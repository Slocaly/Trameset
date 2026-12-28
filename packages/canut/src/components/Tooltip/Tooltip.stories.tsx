import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { Tooltip } from './Tooltip.tsx'

const meta = {
  argTypes: {
    content: { control: 'text' },
    side: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] },
    trigger: { control: false },
  },
  args: {
    content: 'Delete this interview',
    trigger: <Button variant="secondary">Delete</Button>,
  },
  component: Tooltip,
  parameters: {
    docs: {
      description: {
        component:
          'A short label that appears when the trigger is hovered or focused. It only names or explains the trigger, so keep it to a few words. It opens on top unless side says otherwise, and moves over when there is no room. Screen readers do not announce it, so the trigger needs its own accessible name, and nothing the user must read or do goes inside it. It cannot be restyled.',
      },
    },
  },
  title: 'Tooltip',
} satisfies Meta<typeof Tooltip>

export default meta

export const Playground: StoryObj<typeof meta> = {}

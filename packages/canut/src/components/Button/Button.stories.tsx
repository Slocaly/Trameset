import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button.tsx'

const meta = {
  argTypes: {
    disabled: { control: 'boolean' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost'] },
  },
  args: { children: 'Save interview', disabled: false, size: 'md', variant: 'primary' },
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          'Triggers an action. Use primary for the one main action on a screen, secondary for the others and ghost for quiet actions. Pick the size from the three on offer. Pass an element to as, such as a router Link, to render a link that looks like a button. It cannot be restyled.',
      },
    },
  },
  title: 'Button',
} satisfies Meta<typeof Button>

export default meta

export const Playground: StoryObj<typeof meta> = {}

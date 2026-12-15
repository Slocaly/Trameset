import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox.tsx'

const meta = {
  argTypes: {
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
  },
  args: {
    'aria-label': 'Strong yes',
    defaultChecked: false,
    disabled: false,
    indeterminate: false,
  },
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          'A box that is on, off or mixed. Mixed is for a parent that selects a group of children. It always needs a label or an aria-label. It cannot be restyled.',
      },
    },
  },
  title: 'Checkbox',
} satisfies Meta<typeof Checkbox>

export default meta

export const Playground: StoryObj<typeof meta> = {}

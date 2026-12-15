import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './Checkbox.tsx'

const meta = {
  argTypes: {
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    defaultChecked: false,
    disabled: false,
    indeterminate: false,
    label: 'Strong yes',
  },
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          'A box that is on, off or mixed. Mixed is for a parent that selects a group of children. The label shows beside the box. Use aria-label instead of label only where the surrounding text already names it, such as a table row. It cannot be restyled.',
      },
    },
  },
  title: 'Checkbox',
} satisfies Meta<typeof Checkbox>

export default meta

export const Playground: StoryObj<typeof meta> = {}

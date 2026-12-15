import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from './radio-group.tsx'

const meta = {
  argTypes: {
    disabled: { control: 'boolean' },
    legend: { control: 'text' },
    options: { control: 'object' },
  },
  args: {
    defaultValue: 'maybe',
    disabled: false,
    legend: 'Decision',
    options: [
      { label: 'Strong yes', value: 'strong-yes' },
      { label: 'Maybe', value: 'maybe' },
      { label: 'No hire', value: 'no-hire' },
    ],
  },
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component:
          'Chooses exactly one option from a short list. The legend names the group and each option has its own label. Arrow keys move between options. Use a select when the list is long. It cannot be restyled.',
      },
    },
  },
  title: 'Radio group',
} satisfies Meta<typeof RadioGroup>

export default meta

export const Playground: StoryObj<typeof meta> = {}

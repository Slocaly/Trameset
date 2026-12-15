import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select.tsx'

const meta = {
  argTypes: {
    disabled: { control: 'boolean' },
    options: { control: 'object' },
    placeholder: { control: 'text' },
  },
  args: {
    'aria-label': 'Decision',
    disabled: false,
    options: [
      { label: 'Strong yes', value: 'strong-yes' },
      { label: 'Maybe', value: 'maybe' },
      { label: 'No hire', value: 'no-hire' },
    ],
    placeholder: 'Choose a decision',
  },
  component: Select,
  parameters: {
    docs: {
      description: {
        component:
          'Chooses one option from a list that opens on press. Use a radio group instead when there are only a few options. It needs an aria-label, or a Field around it for a visible label. It cannot be restyled.',
      },
    },
  },
  title: 'Select',
} satisfies Meta<typeof Select>

export default meta

export const Playground: StoryObj<typeof meta> = {}

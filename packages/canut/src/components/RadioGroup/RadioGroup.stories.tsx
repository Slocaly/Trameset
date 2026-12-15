import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from './RadioGroup.tsx'
import { RadioOption } from './RadioOption.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: {
    disabled: { control: 'boolean' },
    legend: { control: 'text' },
  },
  args: {
    defaultValue: 'maybe',
    disabled: false,
    legend: 'Decision',
  },
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component:
          'Chooses exactly one option from a short list. The legend names the group and each RadioOption inside it has its own label. Arrow keys move between options. Use a select when the list is long. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <RadioGroup {...args}>
      <RadioOption value="strong-yes">Strong yes</RadioOption>
      <RadioOption value="maybe">Maybe</RadioOption>
      <RadioOption value="no-hire">No hire</RadioOption>
    </RadioGroup>
  ),
  title: 'Radio group',
} satisfies Meta<typeof RadioGroup>

export default meta

export const Playground: StoryObj<typeof RadioGroup> = {}

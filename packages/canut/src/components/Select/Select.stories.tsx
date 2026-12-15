import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select.tsx'
import { SelectOption } from './SelectOption.tsx'

const meta = {
  argTypes: {
    children: { control: false },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: {
    'aria-label': 'Decision',
    children: (
      <>
        <SelectOption value="strong-yes">Strong yes</SelectOption>
        <SelectOption value="maybe">Maybe</SelectOption>
        <SelectOption value="no-hire">No hire</SelectOption>
      </>
    ),
    disabled: false,
    placeholder: 'Choose a decision',
  },
  component: Select,
  parameters: {
    docs: {
      description: {
        component:
          'Chooses one option from a list that opens on press. Put one SelectOption per choice directly inside the Select, not inside a wrapper component, or the closed select shows the value and not its label. Use a radio group instead when there are only a few options. It needs an aria-label, or a Field around it for a visible label. It cannot be restyled.',
      },
    },
  },
  title: 'Select',
} satisfies Meta<typeof Select>

export default meta

export const Playground: StoryObj<typeof meta> = {}

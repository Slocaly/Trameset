import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from './Field.tsx'
import { Input } from '@trameset/canut/input'

const meta = {
  argTypes: {
    children: { control: false },
    description: { control: 'text' },
    disabled: { control: 'boolean' },
    error: { control: 'text' },
    label: { control: 'text' },
  },
  args: {
    children: <Input placeholder="Ada Lovelace" />,
    description: 'As written on the CV.',
    disabled: false,
    label: 'Candidate name',
  },
  component: Field,
  parameters: {
    docs: {
      description: {
        component:
          'Gives a control a visible label, a description and an error message, all linked for screen readers. Setting an error marks the control invalid. It cannot be restyled.',
      },
    },
  },
  title: 'Field',
} satisfies Meta<typeof Field>

export default meta

export const Playground: StoryObj<typeof meta> = {}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input.tsx'

const meta = {
  argTypes: {
    'aria-invalid': { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    'aria-invalid': false,
    'aria-label': 'Candidate name',
    disabled: false,
    placeholder: 'Candidate name',
  },
  component: Input,
  parameters: {
    docs: {
      description: {
        component:
          'A single-line text field. It shows the danger border when aria-invalid is set, and always needs a label or an aria-label. Browser autocomplete is off unless autoComplete says otherwise. It cannot be restyled.',
      },
    },
  },
  title: 'Input',
} satisfies Meta<typeof Input>

export default meta

export const Playground: StoryObj<typeof meta> = {}

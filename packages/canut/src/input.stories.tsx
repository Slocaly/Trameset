import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './input.tsx'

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
  title: 'Input',
} satisfies Meta<typeof Input>

export default meta

export const Playground: StoryObj<typeof meta> = {}

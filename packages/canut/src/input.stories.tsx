import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './input.tsx'

const meta = {
  args: { 'aria-label': 'Candidate name', placeholder: 'Candidate name' },
  component: Input,
  title: 'Input',
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Filled: Story = { args: { defaultValue: 'Ada Lovelace' } }

export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'Ada' } }

export const Disabled: Story = { args: { disabled: true } }

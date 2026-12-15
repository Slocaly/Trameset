import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button.tsx'

const meta = {
  argTypes: {
    disabled: { control: 'boolean' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost'] },
  },
  args: { children: 'Save interview', disabled: false, size: 'md', variant: 'primary' },
  component: Button,
  title: 'Button',
} satisfies Meta<typeof Button>

export default meta

export const Playground: StoryObj<typeof meta> = {}

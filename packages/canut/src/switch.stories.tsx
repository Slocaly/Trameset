import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './switch.tsx'

const meta = {
  argTypes: {
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { 'aria-label': 'Share notes', defaultChecked: false, disabled: false },
  component: Switch,
  parameters: {
    docs: {
      description: {
        component:
          'A control that turns a setting on or off right away. Use a checkbox instead when the choice is applied later, on submit. It always needs a label or an aria-label. It cannot be restyled.',
      },
    },
  },
  title: 'Switch',
} satisfies Meta<typeof Switch>

export default meta

export const Playground: StoryObj<typeof meta> = {}

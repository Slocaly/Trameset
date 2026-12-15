import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch.tsx'

const meta = {
  argTypes: {
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: { defaultChecked: false, disabled: false, label: 'Share notes' },
  component: Switch,
  parameters: {
    docs: {
      description: {
        component:
          'A control that turns a setting on or off right away. Use a checkbox instead when the choice is applied later, on submit. The label shows beside the switch. Use aria-label instead of label only where the surrounding text already names it. It cannot be restyled.',
      },
    },
  },
  title: 'Switch',
} satisfies Meta<typeof Switch>

export default meta

export const Playground: StoryObj<typeof meta> = {}

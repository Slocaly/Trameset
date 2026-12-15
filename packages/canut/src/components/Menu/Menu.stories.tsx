import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { Menu } from './Menu.tsx'

function doNothing(): void {}

const meta = {
  argTypes: {
    actions: { control: 'object' },
    trigger: { control: false },
  },
  args: {
    actions: [
      { label: 'Rename', onSelect: doNothing },
      { label: 'Duplicate', onSelect: doNothing },
      { disabled: true, label: 'Export', onSelect: doNothing },
      { destructive: true, label: 'Delete', onSelect: doNothing },
    ],
    trigger: <Button variant="secondary">Actions</Button>,
  },
  component: Menu,
  parameters: {
    docs: {
      description: {
        component:
          'A list of actions that opens from a button. Each action has a label and runs when chosen, then the menu closes. Arrow keys move between actions, typing jumps to one, and Escape closes it. Mark an action destructive when it deletes something. Labels must be unique within a menu. Use a select to choose a value, not an action. It cannot be restyled.',
      },
    },
  },
  title: 'Menu',
} satisfies Meta<typeof Menu>

export default meta

export const Playground: StoryObj<typeof meta> = {}

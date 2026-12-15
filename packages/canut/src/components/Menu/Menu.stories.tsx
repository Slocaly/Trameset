import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { Menu } from './Menu.tsx'
import { MenuItem } from './MenuItem.tsx'

const meta = {
  argTypes: {
    children: { control: false },
    trigger: { control: false },
  },
  args: {
    children: (
      <>
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuItem disabled>Export</MenuItem>
        <MenuItem variant="destructive">Delete</MenuItem>
      </>
    ),
    trigger: <Button variant="secondary">Actions</Button>,
  },
  component: Menu,
  parameters: {
    docs: {
      description: {
        component:
          'A list of actions that opens from a button. Put one MenuItem per action inside the Menu. Each item runs its onClick when chosen, then the menu closes. Arrow keys move between items, typing jumps to one, and Escape closes it. Give an item variant="destructive" when it deletes something. Use a select to choose a value, not an action. It cannot be restyled.',
      },
    },
  },
  title: 'Menu',
} satisfies Meta<typeof Menu>

export default meta

export const Playground: StoryObj<typeof meta> = {}

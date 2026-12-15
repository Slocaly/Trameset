import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { Popover } from './Popover.tsx'

const meta = {
  argTypes: {
    children: { control: 'text' },
    description: { control: 'text' },
    title: { control: 'text' },
    trigger: { control: false },
  },
  args: {
    children: 'Strong yes means you would hire today. No hire means you would not.',
    description: 'Pick the closest match.',
    title: 'Rating guide',
    trigger: <Button variant="secondary">Rating guide</Button>,
  },
  component: Popover,
  parameters: {
    docs: {
      description: {
        component:
          'A small panel next to its trigger, for help or a short choice that does not need the whole page. It has a required title, an optional description and the content. Escape or a press outside closes it. Use a dialog instead when the user must decide before going on. It cannot be restyled.',
      },
    },
  },
  title: 'Popover',
} satisfies Meta<typeof Popover>

export default meta

export const Playground: StoryObj<typeof meta> = {}

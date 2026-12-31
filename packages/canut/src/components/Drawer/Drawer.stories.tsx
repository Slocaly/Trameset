import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { Drawer } from './Drawer.tsx'
import type { DrawerProps } from './Drawer.tsx'
import type { ReactElement } from 'react'
import { useState } from 'react'

const TRIGGER = <Button>Open drawer</Button>

function Render({ side, title }: DrawerProps): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Drawer onOpenChange={setOpen} open={open} side={side} title={title} trigger={TRIGGER}>
      The outline of the deck goes here.
    </Drawer>
  )
}

const meta = {
  argTypes: {
    side: { control: 'inline-radio', options: ['left', 'right'] },
    title: { control: 'text' },
  },
  args: { side: 'left', title: 'Outline' },
  component: Drawer,
  parameters: {
    docs: {
      description: {
        component:
          'A panel over the page, for content that does not fit beside it. On a phone it rises from the bottom; on a wider screen it takes the full height on its `side`, left by default. It takes `open`, `onOpenChange` and a required title. It closes with its button, Escape, a press outside or a swipe back, and focus stays inside it while open. It cannot be restyled.',
      },
    },
  },
  render: Render,
  title: 'Drawer',
} satisfies Meta<typeof Drawer>

export default meta

export const Playground: StoryObj<typeof Drawer> = {}

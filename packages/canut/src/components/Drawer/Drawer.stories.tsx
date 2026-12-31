import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { Drawer } from './Drawer.tsx'
import type { DrawerProps } from './Drawer.tsx'
import type { ReactElement } from 'react'
import { useState } from 'react'

const TRIGGER = <Button>Open drawer</Button>

function Render({ title }: DrawerProps): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Drawer onOpenChange={setOpen} open={open} title={title} trigger={TRIGGER}>
      The outline of the deck goes here.
    </Drawer>
  )
}

const meta = {
  argTypes: { title: { control: 'text' } },
  args: { title: 'Outline' },
  component: Drawer,
  parameters: {
    docs: {
      description: {
        component:
          'A panel that rises from the bottom of the screen, for content that does not fit beside the page on a phone. It takes `open`, `onOpenChange` and a required title. It closes with its button, Escape, a press outside or a swipe down, and focus stays inside it while open. It cannot be restyled.',
      },
    },
  },
  render: Render,
  title: 'Drawer',
} satisfies Meta<typeof Drawer>

export default meta

export const Playground: StoryObj<typeof Drawer> = {}

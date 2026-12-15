import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import { Dialog } from './Dialog.tsx'

const meta = {
  argTypes: {
    children: { control: 'text' },
    description: { control: 'text' },
    title: { control: 'text' },
    trigger: { control: false },
  },
  args: {
    children: 'This removes the notes and the ratings. It cannot be undone.',
    description: 'You are deleting the System design interview.',
    title: 'Delete interview',
    trigger: <Button>Open dialog</Button>,
  },
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          'A window over the page that asks for a decision or a short task. It has a required title, an optional description, the content, and a close button. Focus stays inside it until it closes, and Escape closes it. It cannot be restyled.',
      },
    },
  },
  title: 'Dialog',
} satisfies Meta<typeof Dialog>

export default meta

export const Playground: StoryObj<typeof meta> = {}

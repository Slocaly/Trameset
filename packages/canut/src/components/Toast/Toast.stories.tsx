import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import type { ReactElement } from 'react'
import type { ToastOptions } from './use-toast.ts'
import { ToastProvider } from './Toast.tsx'
import { useCallback } from 'react'
import { useToast } from './use-toast.ts'

function ToastDemo({ description, title, variant }: ToastOptions): ReactElement {
  const { show } = useToast()
  const handleClick = useCallback(() => {
    show({ description, title, variant })
  }, [description, show, title, variant])

  return <Button onClick={handleClick}>Show toast</Button>
}

const meta = {
  argTypes: {
    description: { control: 'text' },
    title: { control: 'text' },
    variant: { control: 'inline-radio', options: ['default', 'success', 'danger'] },
  },
  args: {
    description: 'Notes are kept for 30 days.',
    title: 'Interview saved',
    variant: 'default',
  },
  component: ToastDemo,
  decorators: [
    (Story): ReactElement => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'A short message about something that just happened, shown in the corner for a few seconds. Put one ToastProvider around the app, then call show from useToast with a title, an optional description and a variant. The message is announced politely by screen readers and has a close button, so keep it to information the user does not need to act on. It cannot be restyled.',
      },
    },
  },
  title: 'Toast',
} satisfies Meta<typeof ToastDemo>

export default meta

export const Playground: StoryObj<typeof meta> = {}

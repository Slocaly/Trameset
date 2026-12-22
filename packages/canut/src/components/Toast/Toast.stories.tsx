import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@trameset/canut/button'
import type { ReactElement } from 'react'
import type { ToastOptions } from './use-toast.ts'
import { ToastProvider } from './Toast.tsx'
import { useCallback } from 'react'
import { useToast } from './use-toast.ts'

function ToastDemo({ description, title }: Omit<ToastOptions, 'variant'>): ReactElement {
  const { show } = useToast()
  const handleDefault = useCallback(() => {
    show({ description, title, variant: 'default' })
  }, [description, show, title])
  const handleSuccess = useCallback(() => {
    show({ description, title, variant: 'success' })
  }, [description, show, title])
  const handleDanger = useCallback(() => {
    show({ description, title, variant: 'danger' })
  }, [description, show, title])

  return (
    <div className="flex gap-2">
      <Button onClick={handleDefault}>Default toast</Button>
      <Button onClick={handleSuccess}>Success toast</Button>
      <Button onClick={handleDanger}>Danger toast</Button>
    </div>
  )
}

const meta = {
  argTypes: {
    description: { control: 'text' },
    title: { control: 'text' },
  },
  args: {
    description: 'Notes are kept for 30 days.',
    title: 'Interview saved',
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
          'A short message about something that just happened, shown at the bottom center for a few seconds and stacked when there are several. Put one ToastProvider around the app, then call show from useToast with a title, an optional description and a variant: default, success or danger. The message is announced politely by screen readers and has a close button, so keep it to information the user does not need to act on. It cannot be restyled.',
      },
    },
  },
  title: 'Toast',
} satisfies Meta<typeof ToastDemo>

export default meta

export const Playground: StoryObj<typeof meta> = {}

import type { ChangeEvent, ReactElement } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useCallback, useState } from 'react'
import { Textarea } from './Textarea.tsx'
import type { TextareaProps } from './Textarea.tsx'

function Render({ value: typedValue, ...args }: TextareaProps): ReactElement {
  const [edited, setEdited] = useState({ from: typedValue, value: typedValue })
  const value = edited.from === typedValue ? edited.value : typedValue
  const editValue = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>): void => {
      setEdited({ from: typedValue, value: event.target.value })
    },
    [typedValue],
  )

  return <Textarea {...args} onChange={editValue} value={value} />
}

const meta = {
  argTypes: {
    'aria-invalid': { control: 'boolean' },
    disabled: { control: 'boolean' },
    value: { control: 'text' },
  },
  args: {
    'aria-invalid': false,
    'aria-label': 'Note',
    disabled: false,
    placeholder: 'Write a note',
    value: '',
  },
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component:
          'A multi-line text field that grows with what is typed. It shows the danger border when aria-invalid is set, and always needs a label or an aria-label. It takes the value and onChange of a native textarea, so it sits directly inside a form field. It cannot be restyled.',
      },
    },
  },
  render: Render,
  title: 'Textarea',
} satisfies Meta<typeof Textarea>

export default meta

export const Playground: StoryObj<typeof Textarea> = {}

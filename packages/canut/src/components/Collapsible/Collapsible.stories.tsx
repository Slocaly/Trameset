import type { Meta, StoryObj } from '@storybook/react-vite'
import { useCallback, useState } from 'react'
import { Collapsible } from './Collapsible.tsx'
import type { CollapsibleProps } from './Collapsible.tsx'
import type { ReactElement } from 'react'

function Render({ open: chosenOpen, ...args }: CollapsibleProps): ReactElement {
  const [toggled, setToggled] = useState({ from: chosenOpen, open: chosenOpen })
  const open = toggled.from === chosenOpen ? toggled.open : chosenOpen
  const toggle = useCallback(
    (nextOpen: boolean): void => {
      setToggled({ from: chosenOpen, open: nextOpen })
    },
    [chosenOpen],
  )

  return (
    <Collapsible {...args} onOpenChange={toggle} open={open}>
      A closure is a function that keeps access to the variables around it.
    </Collapsible>
  )
}

const meta = {
  argTypes: {
    label: { control: 'text' },
    open: { control: 'boolean' },
  },
  args: { label: 'Expected answer', open: false },
  component: Collapsible,
  parameters: {
    docs: {
      description: {
        component:
          'A section that hides its content until asked, under a label that stays visible. Its parent holds open and onOpenChange. Line breaks in plain text are kept. It cannot be restyled.',
      },
    },
  },
  render: Render,
  title: 'Collapsible',
} satisfies Meta<typeof Collapsible>

export default meta

export const Playground: StoryObj<typeof Collapsible> = {}

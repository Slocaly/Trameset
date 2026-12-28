import type { Meta, StoryObj } from '@storybook/react-vite'
import { useCallback, useState } from 'react'
import type { ReactElement } from 'react'
import { Scale } from './Scale.tsx'
import { ScaleItem } from './ScaleItem.tsx'
import type { ScaleProps } from './Scale.tsx'

function Render({ value: chosenValue, ...args }: ScaleProps): ReactElement {
  const [picked, setPicked] = useState({ from: chosenValue, value: chosenValue })
  const value = picked.from === chosenValue ? picked.value : chosenValue
  const pickValue = useCallback(
    (nextValue: string): void => {
      setPicked({ from: chosenValue, value: nextValue })
    },
    [chosenValue],
  )

  return (
    <Scale {...args} onValueChange={pickValue} value={value}>
      <ScaleItem value="good" variant="success">
        Good
      </ScaleItem>
      <ScaleItem value="average" variant="warning">
        Average
      </ScaleItem>
      <ScaleItem value="weak" variant="danger">
        Weak
      </ScaleItem>
    </Scale>
  )
}

const meta = {
  argTypes: {
    value: { control: 'inline-radio', options: ['', 'good', 'average', 'weak'] },
    variant: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
  },
  args: { 'aria-label': 'Answer', value: 'average', variant: 'vertical' },
  component: Scale,
  parameters: {
    docs: {
      description: {
        component:
          'A track of dots, like the Trameset logo, to judge something. The vertical variant joins the dots with a line, and the horizontal one is a row of equal tiles that fills its width, for touch. It needs an aria-label that names it, and each ScaleItem takes a value, a text label and a success, warning or danger variant. Picking the chosen dot again clears it, and the value is then an empty string. Use a SegmentedControl instead when one choice must stay on. It cannot be restyled.',
      },
    },
  },
  render: Render,
  title: 'Scale',
} satisfies Meta<typeof Scale>

export default meta

export const Playground: StoryObj<typeof Scale> = {}

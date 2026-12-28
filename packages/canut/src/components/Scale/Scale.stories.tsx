import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Scale } from './Scale.tsx'
import { ScaleItem } from './ScaleItem.tsx'

const meta = {
  argTypes: {
    defaultValue: { control: 'inline-radio', options: ['good', 'average', 'weak'] },
  },
  args: { 'aria-label': 'Answer', defaultValue: 'average' },
  component: Scale,
  parameters: {
    docs: {
      description: {
        component:
          'A vertical track of dots, like the Trameset logo, to judge something. It needs an aria-label that names it, and each ScaleItem takes a value, a text label and a success, warning or danger variant. Picking the chosen dot again clears it, and the value is then an empty string. Use a SegmentedControl instead when one choice must stay on. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <Scale {...args}>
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
  ),
  title: 'Scale',
} satisfies Meta<typeof Scale>

export default meta

export const Playground: StoryObj<typeof Scale> = {}

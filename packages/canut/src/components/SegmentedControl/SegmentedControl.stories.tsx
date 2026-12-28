import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { SegmentedControl } from './SegmentedControl.tsx'
import { SegmentedControlItem } from './SegmentedControlItem.tsx'

const meta = {
  argTypes: {
    defaultValue: { control: 'inline-radio', options: ['good', 'average', 'weak'] },
  },
  args: { 'aria-label': 'Answer', defaultValue: 'average' },
  component: SegmentedControl,
  parameters: {
    docs: {
      description: {
        component:
          'A short row of exclusive choices that apply right away, with the current one raised. It needs an aria-label that names it, and each SegmentedControlItem takes a value, a text label and an optional icon. A chosen item cannot be unchosen. The variant of an item is default, or success, warning or danger when the choice is a judgement; keep a text label that says it without the color. Use a RadioGroup instead when the choice is applied on submit or the options need descriptions. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <SegmentedControl {...args}>
      <SegmentedControlItem value="good" variant="success">
        Good
      </SegmentedControlItem>
      <SegmentedControlItem value="average" variant="warning">
        Average
      </SegmentedControlItem>
      <SegmentedControlItem value="weak" variant="danger">
        Weak
      </SegmentedControlItem>
    </SegmentedControl>
  ),
  title: 'SegmentedControl',
} satisfies Meta<typeof SegmentedControl>

export default meta

export const Playground: StoryObj<typeof SegmentedControl> = {}

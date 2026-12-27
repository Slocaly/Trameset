import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { SegmentedControl } from './SegmentedControl.tsx'
import { SegmentedControlItem } from './SegmentedControlItem.tsx'

const meta = {
  argTypes: {
    defaultValue: { control: 'inline-radio', options: ['day', 'week', 'month'] },
  },
  args: { 'aria-label': 'Range', defaultValue: 'week' },
  component: SegmentedControl,
  parameters: {
    docs: {
      description: {
        component:
          'A short row of exclusive choices that apply right away, with the current one raised. It needs an aria-label that names it, and each SegmentedControlItem takes a value, a text label and an optional icon. One item is always chosen. Use a RadioGroup instead when the choice is applied on submit or the options need descriptions. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <SegmentedControl {...args}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  ),
  title: 'SegmentedControl',
} satisfies Meta<typeof SegmentedControl>

export default meta

export const Playground: StoryObj<typeof SegmentedControl> = {}

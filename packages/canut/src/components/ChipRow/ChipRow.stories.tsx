import type { Meta, StoryObj } from '@storybook/react-vite'
import { Chip } from './Chip.tsx'
import { ChipRow } from './ChipRow.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: { 'aria-label': { control: 'text' } },
  args: { 'aria-label': 'Questions' },
  component: ChipRow,
  parameters: {
    docs: {
      description: {
        component:
          'A row of neighbouring choices on a single line that scrolls sideways. It needs an aria-label, and takes Chips as children. A chip is a button by default, or any element passed to `as`, such as a router link, and cuts off a long label. The chip with `aria-current` is highlighted, and the row scrolls to it. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <ChipRow {...args}>
      <Chip>What is a cache?</Chip>
      <Chip aria-current="page">How does eviction work?</Chip>
      <Chip>When would you shard a database?</Chip>
    </ChipRow>
  ),
  title: 'Navigation/ChipRow',
} satisfies Meta<typeof ChipRow>

export default meta

export const Playground: StoryObj<typeof ChipRow> = {}

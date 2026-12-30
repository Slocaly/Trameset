import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChipList } from './ChipList.tsx'
import { ChipListItem } from './ChipListItem.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: { 'aria-label': { control: 'text' } },
  args: { 'aria-label': 'Questions' },
  component: ChipList,
  parameters: {
    docs: {
      description: {
        component:
          'A row of neighbouring choices on a single line that scrolls sideways. It needs an aria-label, and takes ChipListItems as children. An item is a button by default, or any element passed to `as`, such as a router link, and cuts off a long label. The item with `aria-current` is highlighted, and the list scrolls to it. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <ChipList {...args}>
      <ChipListItem>What is a cache?</ChipListItem>
      <ChipListItem aria-current="page">How does eviction work?</ChipListItem>
      <ChipListItem>When would you shard a database?</ChipListItem>
    </ChipList>
  ),
  title: 'Navigation/ChipList',
} satisfies Meta<typeof ChipList>

export default meta

export const Playground: StoryObj<typeof ChipList> = {}

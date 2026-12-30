import type { Meta, StoryObj } from '@storybook/react-vite'
import { List } from './List.tsx'
import { ListItem } from './ListItem.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: { 'aria-label': { control: 'text' } },
  args: { 'aria-label': 'Topics' },
  component: List,
  parameters: {
    docs: {
      description: {
        component:
          'A column of choices in one frame. It needs an aria-label, and takes ListItems as children. An item is a button by default, or any element passed to `as`, such as a router link, and can carry a description under its label. The item with `aria-current` is highlighted. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <List {...args}>
      <ListItem description="4 questions">Caching</ListItem>
      <ListItem aria-current="true">How does eviction work?</ListItem>
      <ListItem>What is LRU?</ListItem>
    </List>
  ),
  title: 'List',
} satisfies Meta<typeof List>

export default meta

export const Playground: StoryObj<typeof List> = {}

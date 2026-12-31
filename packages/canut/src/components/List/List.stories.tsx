import type { ComponentProps, ReactElement } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { List } from './List.tsx'
import { ListItem } from './ListItem.tsx'
import type { ListItemProps } from './ListItem.tsx'

const meta = {
  argTypes: {
    'aria-label': { control: 'text' },
    variant: { control: 'inline-radio', options: ['default', 'success', 'warning', 'danger'] },
  },
  args: { 'aria-label': 'Topics', variant: 'success' },
  component: List,
  parameters: {
    docs: {
      description: {
        component:
          'A column of choices in one frame. It needs an aria-label, and takes ListItems as children. An item is a button by default, or any element passed to `as`, such as a router link, and can carry a description under its label. The success, warning and danger variants mark its left edge, to grade it: say the grade in the label too, since color alone does not reach everyone. The item with `aria-current` is highlighted. It cannot be restyled.',
      },
    },
  },
  render: ({ variant, ...args }): ReactElement => (
    <List {...args}>
      <ListItem description="4 questions" variant={variant}>
        Caching
      </ListItem>
      <ListItem aria-current="true">How does eviction work?</ListItem>
      <ListItem>What is LRU?</ListItem>
    </List>
  ),
  title: 'List',
} satisfies Meta<ComponentProps<typeof List> & Pick<ListItemProps, 'variant'>>

export default meta

export const Playground: StoryObj<typeof List> = {}

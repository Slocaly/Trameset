import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumb } from './Breadcrumb.tsx'
import { BreadcrumbItem } from './BreadcrumbItem.tsx'
import type { ReactElement } from 'react'

const meta = {
  argTypes: { 'aria-label': { control: 'text' } },
  args: { 'aria-label': 'Path' },
  component: Breadcrumb,
  parameters: {
    docs: {
      description: {
        component:
          'The path to the current level, on a single line that scrolls sideways. It needs an aria-label, and takes BreadcrumbItems as children, from the root to the current level. An item is a button by default, or any element passed to `as`, such as a router link. Give the last one `aria-current`: it is highlighted, and the path scrolls to it. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <Breadcrumb {...args}>
      <BreadcrumbItem>System design</BreadcrumbItem>
      <BreadcrumbItem>Caching</BreadcrumbItem>
      <BreadcrumbItem aria-current="location">How does eviction work?</BreadcrumbItem>
    </Breadcrumb>
  ),
  title: 'Navigation/Breadcrumb',
} satisfies Meta<typeof Breadcrumb>

export default meta

export const Playground: StoryObj<typeof Breadcrumb> = {}

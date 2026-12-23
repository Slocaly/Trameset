import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Sidebar } from './Sidebar.tsx'
import { SidebarFooter } from './SidebarFooter.tsx'
import { SidebarItem } from './SidebarItem.tsx'

const meta = {
  component: Sidebar,
  decorators: [
    (Story): ReactElement => (
      <div className="h-96">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'The main navigation, a column that fills the height it is given. Put anything first, such as a logo link, then SidebarItems, then a SidebarFooter for the items that belong at the bottom. An item is a link by default, or any element passed to `as`, such as a router link. The item whose link has `aria-current="page"` is highlighted. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <Sidebar {...args}>
      <SidebarItem href="#interviews" aria-current="page">
        My interviews
      </SidebarItem>
      <SidebarItem href="#questions">My questions</SidebarItem>
      <SidebarFooter>
        <SidebarItem href="#settings">Settings</SidebarItem>
      </SidebarFooter>
    </Sidebar>
  ),
  title: 'Sidebar',
} satisfies Meta<typeof Sidebar>

export default meta

export const Playground: StoryObj<typeof meta> = { args: { 'aria-label': 'Main' } }

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Sidebar } from './Sidebar.tsx'
import { SidebarFooter } from './SidebarFooter.tsx'
import { SidebarItem } from './SidebarItem.tsx'

const icon = (path: string): ReactElement => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
)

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
          'The main navigation, a column that fills the height it is given. Put anything first, such as a logo link, then SidebarItems, each with an icon before its label, then a SidebarFooter for the items that belong at the bottom. An item is a link by default, or any element passed to `as`, such as a router link. The item whose link has `aria-current="page"` is highlighted. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <Sidebar {...args}>
      <SidebarItem href="#interviews" aria-current="page">
        {icon(
          'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
        )}
        My interviews
      </SidebarItem>
      <SidebarItem href="#questions">
        {icon(
          'M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
        )}
        My questions
      </SidebarItem>
      <SidebarFooter>
        <SidebarItem href="#settings">
          {icon('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z')}
          Settings
        </SidebarItem>
      </SidebarFooter>
    </Sidebar>
  ),
  title: 'Navigation/Sidebar',
} satisfies Meta<typeof Sidebar>

export default meta

export const Playground: StoryObj<typeof meta> = { args: { 'aria-label': 'Main' } }

import type { Meta, StoryObj } from '@storybook/react-vite'
import { BottomNav } from './BottomNav.tsx'
import { BottomNavItem } from './BottomNavItem.tsx'
import type { ReactElement } from 'react'

const icon = (path: string): ReactElement => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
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
  component: BottomNav,
  decorators: [
    (Story): ReactElement => (
      <div className="w-96 bg-canvas p-2">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'The main navigation for small screens, a rounded, floating row of items that share the width it is given, with a margin around it so it sits off the screen edges. Pin it to the bottom of the screen where it is used. Put BottomNavItems in it, each with an icon before its label, so three to five items fit. An item is a link by default, or any element passed to `as`, such as a router link. The item whose link has `aria-current="page"` is highlighted. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <BottomNav {...args}>
      <BottomNavItem href="#interviews" aria-current="page">
        {icon(
          'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
        )}
        Interviews
      </BottomNavItem>
      <BottomNavItem href="#questions">
        {icon(
          'M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
        )}
        Questions
      </BottomNavItem>
      <BottomNavItem href="#settings">
        {icon('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z')}
        Settings
      </BottomNavItem>
    </BottomNav>
  ),
  title: 'Navigation/Bottom nav',
} satisfies Meta<typeof BottomNav>

export default meta

export const Playground: StoryObj<typeof meta> = { args: { 'aria-label': 'Main' } }

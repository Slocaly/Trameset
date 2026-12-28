import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Toolbar } from './Toolbar.tsx'
import { ToolbarButton } from './ToolbarButton.tsx'

const icon = (path: string): ReactElement => (
  <svg
    aria-hidden="true"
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
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
  component: Toolbar,
  parameters: {
    docs: {
      description: {
        component:
          'A floating pill of the main actions of a screen, a row by default or a column with orientation vertical. Put it where it is used, such as at the bottom of a canvas. Put one ToolbarButton per action inside the Toolbar, each with an icon as its child and a label that names the action. The label is the accessible name and shows as a tooltip on hover or focus, so pick icons that are understood without it on touch screens. Arrow keys move between buttons, left and right in a row, up and down in a column, where tooltips open to the side. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <Toolbar {...args}>
      <ToolbarButton label="Add">{icon('M12 5v14M5 12h14')}</ToolbarButton>
      <ToolbarButton label="Confirm">{icon('M20 6 9 17l-5-5')}</ToolbarButton>
      <ToolbarButton label="Delete" disabled>
        {icon('M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3')}
      </ToolbarButton>
    </Toolbar>
  ),
  title: 'Toolbar',
} satisfies Meta<typeof Toolbar>

export default meta

export const Playground: StoryObj<typeof Toolbar> = {
  args: { 'aria-label': 'Actions', orientation: 'horizontal' },
}

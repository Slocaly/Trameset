import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Tab } from './Tab.tsx'
import { TabList } from './TabList.tsx'
import { TabPanel } from './TabPanel.tsx'
import { Tabs } from './Tabs.tsx'

const meta = {
  argTypes: {
    defaultValue: { control: 'inline-radio', options: ['notes', 'ratings'] },
  },
  args: { defaultValue: 'notes' },
  component: Tabs,
  decorators: [
    (Story): ReactElement => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Switches between panels of content on the same page. A TabList holds one Tab per panel and needs an aria-label that names it, and each Tab is paired with a TabPanel by its value. Arrow keys move between tabs. Use it for sections of one thing, not for navigating between pages. It cannot be restyled.',
      },
    },
  },
  render: (args): ReactElement => (
    <Tabs {...args}>
      <TabList aria-label="Interview">
        <Tab value="notes">Notes</Tab>
        <Tab value="ratings">Ratings</Tab>
        <Tab disabled value="debrief">
          Debrief
        </Tab>
      </TabList>
      <TabPanel value="notes">Strong on trade-offs, thin on failure handling.</TabPanel>
      <TabPanel value="ratings">Four out of five on design, three on communication.</TabPanel>
      <TabPanel value="debrief">Available after the interview ends.</TabPanel>
    </Tabs>
  ),
  title: 'Tabs',
} satisfies Meta<typeof Tabs>

export default meta

export const Playground: StoryObj<typeof Tabs> = {}

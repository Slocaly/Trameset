import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Separator } from './Separator.tsx'

const meta = {
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
  args: { orientation: 'horizontal' },
  component: Separator,
  decorators: [
    (Story): ReactElement => (
      <div className="flex h-16 w-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'A thin line that divides content, horizontal by default. A vertical one stretches to the height of the row it is in. It cannot be restyled.',
      },
    },
  },
  title: 'Separator',
} satisfies Meta<typeof Separator>

export default meta

export const Playground: StoryObj<typeof meta> = {}

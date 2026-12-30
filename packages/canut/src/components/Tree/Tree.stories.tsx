import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { Tree } from './Tree.tsx'
import { TreeItem } from './TreeItem.tsx'
import type { TreeProps } from './Tree.tsx'
import { useState } from 'react'

function Render(args: TreeProps): ReactElement {
  const [open, setOpen] = useState(true)

  return (
    <Tree {...args}>
      <TreeItem label="Caching" onOpenChange={setOpen} open={open} toggleLabel="Caching branch">
        <TreeItem aria-current="page" label="How does eviction work?" />
        <TreeItem label="What is a cache stampede?" />
      </TreeItem>
      <TreeItem label="Databases" />
    </Tree>
  )
}

const meta = {
  argTypes: { 'aria-label': { control: 'text' } },
  args: { 'aria-label': 'Deck' },
  component: Tree,
  parameters: {
    docs: {
      description: {
        component:
          'A hierarchy whose branches fold. It needs an aria-label, and takes TreeItems as children, which nest. An item is a button by default, or any element passed to `as`, and is highlighted with `aria-current`. An item with children also takes open, onOpenChange and a toggleLabel naming its fold button. It is a set of nested lists, moved through with Tab, not an ARIA tree. It cannot be restyled.',
      },
    },
  },
  render: Render,
  title: 'Navigation/Tree',
} satisfies Meta<typeof Tree>

export default meta

export const Playground: StoryObj<typeof Tree> = {}

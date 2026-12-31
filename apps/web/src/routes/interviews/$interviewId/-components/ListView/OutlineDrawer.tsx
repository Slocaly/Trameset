import { Button } from '@trameset/canut/button'
import { Drawer } from '@trameset/canut/drawer'
import type { JSX } from 'react'
import type { OutlineProps } from './use-outline-tree.ts'
import { OutlineTree } from './OutlineTree.tsx'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function OutlineDrawer(props: OutlineProps): JSX.Element {
  const { deck, interviewId, nodeId, nodes, unfolding } = props
  const { t } = useTranslation('interviews')
  const [open, setOpen] = useState(false)
  const title = t('page.list.outline')
  const trigger = <Button variant="secondary">{title}</Button>
  const close = (): void => {
    setOpen(false)
  }

  return (
    <Drawer onOpenChange={setOpen} open={open} title={title} trigger={trigger}>
      <OutlineTree
        deck={deck}
        interviewId={interviewId}
        nodeId={nodeId}
        nodes={nodes}
        onSelect={close}
        unfolding={unfolding}
      />
    </Drawer>
  )
}

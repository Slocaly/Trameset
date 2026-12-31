import { Button } from '@trameset/canut/button'
import type { DeckTreeSource } from './use-deck-tree.ts'
import { DeckTreeTabs } from './DeckTreeTabs.tsx'
import { Drawer } from '@trameset/canut/drawer'
import type { JSX } from 'react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function DeckTreeDrawer(props: DeckTreeSource): JSX.Element {
  const { deck, interviewId, nodeId, nodes, unfolding } = props
  const { t } = useTranslation('interviews')
  const [open, setOpen] = useState(false)
  const trigger = <Button variant="secondary">{t('page.list.deckTree')}</Button>
  const close = (): void => {
    setOpen(false)
  }

  return (
    <Drawer onOpenChange={setOpen} open={open} title={t('page.list.deckTree')} trigger={trigger}>
      <DeckTreeTabs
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

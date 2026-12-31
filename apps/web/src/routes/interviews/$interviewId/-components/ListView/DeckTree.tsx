import type { DeckTreeSource } from './use-deck-tree.ts'
import type { JSX } from 'react'
import { Tree } from '@trameset/canut/tree'
import { TreeItem } from '@trameset/canut/tree-item'
import { useDeckTree } from './use-deck-tree.ts'
import { useTranslation } from 'react-i18next'

interface DeckTreeProps extends DeckTreeSource {
  readonly onSelect?: (() => void) | undefined
}

export function DeckTree(props: DeckTreeProps): JSX.Element {
  const { nodeId, onSelect } = props
  const { t } = useTranslation('interviews')
  const tree = useDeckTree(props, onSelect)

  return (
    <Tree aria-label={t('page.list.deckTree')} tree={tree}>
      {tree.items.map((item) => (
        <TreeItem aria-current={item.id === nodeId ? 'page' : undefined} item={item} key={item.id}>
          {item.name}
        </TreeItem>
      ))}
    </Tree>
  )
}

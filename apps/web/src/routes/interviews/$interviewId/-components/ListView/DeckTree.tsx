import type { ChangeEvent, JSX } from 'react'
import type { DeckTreeSource } from './use-deck-tree.ts'
import { Input } from '@trameset/canut/input'
import { Tree } from '@trameset/canut/tree'
import { TreeItem } from '@trameset/canut/tree-item'
import { useDeckTree } from './use-deck-tree.ts'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface DeckTreeProps extends DeckTreeSource {
  readonly onSelect?: (() => void) | undefined
}

export function DeckTree(props: DeckTreeProps): JSX.Element {
  const { nodeId, onSelect } = props
  const { t } = useTranslation('interviews')
  const [query, setQuery] = useState('')
  const tree = useDeckTree(props, { onSelect, query })
  const type = (event: ChangeEvent<HTMLInputElement>): void => {
    setQuery(event.target.value)
  }

  return (
    <div className="grid gap-2">
      <Input aria-label={t('page.list.search')} onChange={type} type="search" value={query} />
      {tree.items.length === 0 && <p className="text-sm text-fg-muted">{t('page.list.noMatch')}</p>}
      <Tree aria-label={t('page.list.deckTree')} tree={tree}>
        {tree.items.map((item) => (
          <TreeItem
            aria-current={item.id === nodeId ? 'page' : undefined}
            item={item}
            key={item.id}
          >
            {item.name}
          </TreeItem>
        ))}
      </Tree>
    </div>
  )
}

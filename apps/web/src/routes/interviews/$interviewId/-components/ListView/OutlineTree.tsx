import type { JSX } from 'react'
import type { OutlineProps } from './use-outline-tree.ts'
import { Tree } from '@trameset/canut/tree'
import { TreeItem } from '@trameset/canut/tree-item'
import { useOutlineTree } from './use-outline-tree.ts'
import { useTranslation } from 'react-i18next'

interface OutlineTreeProps extends OutlineProps {
  readonly onSelect?: (() => void) | undefined
}

export function OutlineTree(props: OutlineTreeProps): JSX.Element {
  const { nodeId, onSelect } = props
  const { t } = useTranslation('interviews')
  const tree = useOutlineTree(props, onSelect)

  return (
    <Tree aria-label={t('page.list.outline')} tree={tree}>
      {tree.items.map((item) => (
        <TreeItem aria-current={item.id === nodeId ? 'page' : undefined} item={item} key={item.id}>
          {item.name}
        </TreeItem>
      ))}
    </Tree>
  )
}

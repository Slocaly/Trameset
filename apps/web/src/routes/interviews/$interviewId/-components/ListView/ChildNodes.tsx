import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { List } from '@trameset/canut/list'
import { ListItem } from '@trameset/canut/list-item'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface ChildNodesProps {
  readonly interviewId: string
  readonly nodes: readonly NodeRecord[]
}

export function ChildNodes({ interviewId, nodes }: ChildNodesProps): JSX.Element | undefined {
  const { t } = useTranslation('interviews')

  if (nodes.length === 0) {
    return undefined
  }

  return (
    <List aria-label={t('page.list.children')}>
      {nodes.map(({ id, kind, text }) => (
        <ListItem
          as={
            <Link
              params={{ interviewId }}
              search={{ node: id, view: 'list' }}
              to="/interviews/$interviewId"
            />
          }
          description={kind === 'group' ? t('page.list.group') : undefined}
          key={id}
        >
          {text}
        </ListItem>
      ))}
    </List>
  )
}

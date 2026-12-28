import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface ChildNodesProps {
  readonly interviewId: string
  readonly nodes: readonly NodeRecord[]
}

export function ChildNodes({ interviewId, nodes }: ChildNodesProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <nav aria-label={t('page.children')} className="grid gap-3 sm:grid-cols-2">
      {nodes.map((node) => (
        <Card
          as={
            <Link
              params={{ interviewId }}
              search={{ node: node.id }}
              to="/interviews/$interviewId"
            />
          }
          key={node.id}
          variant={node.kind === 'group' ? 'muted' : 'default'}
        >
          <CardTitle level="h3">{node.text}</CardTitle>
        </Card>
      ))}
    </nav>
  )
}

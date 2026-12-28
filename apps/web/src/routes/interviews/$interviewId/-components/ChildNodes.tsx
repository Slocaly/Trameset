import { ChildNode } from './ChildNode.tsx'
import type { JSX } from 'react'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface ChildNodesProps {
  readonly interviewId: string
  readonly nodes: readonly NodeRecord[]
}

export function ChildNodes({ interviewId, nodes }: ChildNodesProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <ul aria-label={t('page.children')} className="grid gap-3 sm:grid-cols-2">
      {nodes.map((node) => (
        <ChildNode
          interviewId={interviewId}
          key={node.id}
          kind={node.kind}
          label={node.text}
          nodeId={node.id}
        />
      ))}
    </ul>
  )
}

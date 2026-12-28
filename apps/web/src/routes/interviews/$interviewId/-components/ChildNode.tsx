import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { NodeKind } from '#src/routes/questions/-db/node.collection.ts'

interface ChildNodeProps {
  readonly interviewId: string
  readonly kind?: NodeKind | undefined
  readonly label: string
  readonly nodeId: string
}

export function ChildNode({ interviewId, kind, label, nodeId }: ChildNodeProps): JSX.Element {
  const nodeLink = (
    <Link params={{ interviewId }} search={{ node: nodeId }} to="/interviews/$interviewId" />
  )

  return (
    <li className="grid">
      <Card as={nodeLink} variant={kind === 'group' ? 'muted' : 'default'}>
        <CardTitle level="h3">{label}</CardTitle>
      </Card>
    </li>
  )
}

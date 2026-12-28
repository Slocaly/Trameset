import { AnswerScale } from './AnswerScale.tsx'
import type { JSX } from 'react'
import { NodeCard } from './NodeCard.tsx'
import type { NodeKind } from '#src/routes/questions/-db/node.collection.ts'

interface CurrentNodeProps {
  readonly interviewId: string
  readonly kind: NodeKind | 'root'
  readonly label: string
  readonly nodeId?: string | undefined
}

export function CurrentNode({ interviewId, kind, label, nodeId }: CurrentNodeProps): JSX.Element {
  return (
    <div className="flex items-center gap-4">
      <NodeCard kind={kind} label={label} />
      {kind === 'question' && nodeId !== undefined && (
        <AnswerScale interviewId={interviewId} key={nodeId} nodeId={nodeId} />
      )}
    </div>
  )
}

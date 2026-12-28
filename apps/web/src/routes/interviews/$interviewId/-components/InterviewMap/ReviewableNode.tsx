import { FollowUpsToggle } from './FollowUpsToggle.tsx'
import type { InterviewNodeData } from './interview-node-data.ts'
import type { JSX } from 'react'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from '#src/routes/-components/Mindmap/NodeSides.tsx'
import { ReviewableCard } from './ReviewableCard.tsx'

interface ReviewableNodeProps extends NodeProps {
  readonly data: InterviewNodeData
}

export function ReviewableNode({
  data: { isUnfolded, label, onToggle, rating },
}: ReviewableNodeProps): JSX.Element {
  return (
    <div className="nopan w-56">
      <div className="relative">
        <ReviewableCard label={label} rating={rating} />
        <NodeSides />
      </div>
      {isUnfolded !== undefined && (
        <FollowUpsToggle isUnfolded={isUnfolded} label={label} onToggle={onToggle} />
      )}
    </div>
  )
}

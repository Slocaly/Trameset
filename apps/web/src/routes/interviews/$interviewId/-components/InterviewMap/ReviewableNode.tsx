import type { JSX } from 'react'
import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from '#src/routes/-components/Mindmap/NodeSides.tsx'
import { ReviewableCard } from './ReviewableCard.tsx'

interface ReviewableNodeProps extends NodeProps {
  readonly data: MindmapLabel & { readonly rating?: string | undefined }
}

export function ReviewableNode({ data: { label, rating } }: ReviewableNodeProps): JSX.Element {
  return (
    <div className="nopan w-56">
      <ReviewableCard label={label} rating={rating} />
      <NodeSides />
    </div>
  )
}

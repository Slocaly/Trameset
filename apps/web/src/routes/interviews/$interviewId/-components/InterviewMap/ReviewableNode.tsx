import type { JSX } from 'react'
import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from '#src/routes/-components/Mindmap/NodeSides.tsx'
import { RatingDot } from './RatingDot.tsx'
import { useId } from 'react'

const BORDERS: Record<string, string> = {
  average: 'border-warning ring-1 ring-warning',
  good: 'border-success ring-1 ring-success',
  weak: 'border-danger ring-1 ring-danger',
}

interface ReviewableNodeProps extends NodeProps {
  readonly data: MindmapLabel & { readonly rating?: string | undefined }
}

export function ReviewableNode({ data: { label, rating } }: ReviewableNodeProps): JSX.Element {
  const ratingId = useId()

  return (
    <div className="nopan w-56">
      <button
        aria-describedby={ratingId}
        aria-label={label}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border bg-surface p-4 text-left font-semibold shadow-sm focus-visible:outline-2 focus-visible:outline-accent ${BORDERS[rating ?? ''] ?? 'border-line'}`}
        type="button"
      >
        {label}
        <RatingDot id={ratingId} rating={rating} />
      </button>
      <NodeSides />
    </div>
  )
}

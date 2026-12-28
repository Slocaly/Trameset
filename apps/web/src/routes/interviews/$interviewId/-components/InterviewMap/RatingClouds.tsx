import { nodeHeight, nodeWidth } from '#src/routes/-components/Mindmap/placement.ts'
import type { InterviewNodeData } from './interview-node-data.ts'
import type { JSX } from 'react'
import type { Node } from '@xyflow/react'
import { ViewportPortal } from '@xyflow/react'

const CLOUDS: Record<string, string> = {
  average: 'bg-warning',
  good: 'bg-success',
  weak: 'bg-danger',
}

const HALF = 2

interface RatingCloudsProps {
  readonly nodes: readonly Node<InterviewNodeData>[]
}

export function RatingClouds({ nodes }: RatingCloudsProps): JSX.Element {
  return (
    <ViewportPortal>
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 -z-10 opacity-30 blur-3xl"
      >
        {nodes.map(({ data: { rating }, id, position }) => (
          <span
            className={`absolute h-96 w-128 -translate-1/2 rounded-full ${CLOUDS[rating ?? ''] ?? 'hidden'}`}
            key={id}
            style={{ left: position.x + nodeWidth / HALF, top: position.y + nodeHeight / HALF }}
          />
        ))}
      </div>
    </ViewportPortal>
  )
}

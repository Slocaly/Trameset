import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import { NodeSide } from './NodeSide.tsx'
import type { QuestionPosition } from '#src/db/question.collection.ts'

interface NodeSidesProps {
  readonly data: MindmapLabel
  readonly nodeId: string
  readonly origin: QuestionPosition
}

const sides = ['top', 'right', 'bottom', 'left'] as const

export function NodeSides({ data, nodeId, origin }: NodeSidesProps): JSX.Element {
  return (
    <>
      {sides.map((side) => (
        <NodeSide data={data} key={side} nodeId={nodeId} origin={origin} side={side} />
      ))}
    </>
  )
}

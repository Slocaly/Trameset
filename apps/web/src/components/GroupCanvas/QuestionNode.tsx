import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from './NodeSides.tsx'

export function QuestionNode({
  data,
  id,
  positionAbsoluteX,
  positionAbsoluteY,
}: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="relative w-56">
      <Card>
        <CardTitle level="h3">{data.label}</CardTitle>
      </Card>
      <NodeSides data={data} nodeId={id} origin={{ x: positionAbsoluteX, y: positionAbsoluteY }} />
    </div>
  )
}

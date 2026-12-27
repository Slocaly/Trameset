import { Handle, Position } from '@xyflow/react'
import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import { NodeAddQuestion } from './NodeAddQuestion.tsx'
import type { NodeProps } from '@xyflow/react'

export function QuestionNode({
  data,
  id,
}: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="w-56">
      <Handle position={Position.Left} type="target" />
      <Card>
        <CardTitle level="h3">{data.label}</CardTitle>
        <NodeAddQuestion groupId={data.groupId} label={data.label} nodeId={id} />
      </Card>
      <Handle position={Position.Right} type="source" />
    </div>
  )
}

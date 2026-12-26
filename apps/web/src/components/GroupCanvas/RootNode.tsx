import { Handle, Position } from '@xyflow/react'
import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import type { NodeProps } from '@xyflow/react'

export function RootNode({ data }: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="w-56">
      <Card variant="muted">
        <CardTitle level="h2">{data.label}</CardTitle>
      </Card>
      <Handle position={Position.Right} type="source" />
    </div>
  )
}

import { Card } from '@trameset/canut/card'
import type { JSX } from 'react'
import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import { NodeHeader } from './NodeHeader.tsx'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from '#src/routes/-components/Mindmap/NodeSides.tsx'

export function GroupNode({
  data: { label },
  id,
}: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="w-56">
      <Card variant="muted">
        <NodeHeader id={id} label={label} />
      </Card>
      <NodeSides />
    </div>
  )
}

import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from '#src/routes/-components/Mindmap/NodeSides.tsx'

export function SectionNode({
  data: { label },
}: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="w-56">
      <Card variant="muted">
        <CardTitle level="h3">{label}</CardTitle>
      </Card>
      <NodeSides />
    </div>
  )
}

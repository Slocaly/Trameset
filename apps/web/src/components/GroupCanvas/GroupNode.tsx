import { Card } from '@trameset/canut/card'
import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from './NodeSides.tsx'
import { QuestionNodeHeader } from './QuestionNodeHeader.tsx'

export function GroupNode({
  data: { label },
  id,
}: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="w-56">
      <Card variant="muted">
        <QuestionNodeHeader id={id} label={label} />
      </Card>
      <NodeSides />
    </div>
  )
}

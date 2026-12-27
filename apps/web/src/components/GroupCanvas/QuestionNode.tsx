import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import { DeleteQuestionDialog } from '#src/components/DeleteQuestionDialog/DeleteQuestionDialog.tsx'
import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from './NodeSides.tsx'

export function QuestionNode({
  data,
  id,
}: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="w-56">
      <Card>
        <CardTitle level="h3">{data.label}</CardTitle>
        <DeleteQuestionDialog label={data.label} questionId={id} />
      </Card>
      <NodeSides />
    </div>
  )
}

import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import { NewQuestionDialog } from '#src/components/NewQuestionDialog/NewQuestionDialog.tsx'

interface NodeAddQuestionProps {
  readonly data: MindmapLabel
  readonly nodeId: string
}

export function NodeAddQuestion({ data, nodeId }: NodeAddQuestionProps): JSX.Element {
  return (
    <div className="nopan">
      <NewQuestionDialog
        groupId={data.groupId}
        parentId={nodeId === data.groupId ? undefined : nodeId}
        parentLabel={data.label}
      />
    </div>
  )
}

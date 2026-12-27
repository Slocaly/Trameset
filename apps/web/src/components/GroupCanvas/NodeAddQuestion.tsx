import type { JSX } from 'react'
import { NewQuestionDialog } from '#src/components/NewQuestionDialog/NewQuestionDialog.tsx'

interface NodeAddQuestionProps {
  readonly groupId: string
  readonly label: string
  readonly nodeId: string
}

export function NodeAddQuestion({ groupId, label, nodeId }: NodeAddQuestionProps): JSX.Element {
  return (
    <div className="nopan">
      <NewQuestionDialog
        groupId={groupId}
        parentId={nodeId === groupId ? undefined : nodeId}
        parentLabel={label}
      />
    </div>
  )
}

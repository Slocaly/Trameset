import { CardTitle } from '@trameset/canut/card-title'
import { DeleteNodeDialog } from '#src/routes/questions/$groupId/-components/DeleteNodeDialog/DeleteNodeDialog.tsx'
import { EditNodeDialog } from '#src/routes/questions/$groupId/-components/EditNodeDialog/EditNodeDialog.tsx'
import type { JSX } from 'react'

interface QuestionNodeHeaderProps {
  readonly id: string
  readonly label: string
}

export function NodeHeader({ id, label }: QuestionNodeHeaderProps): JSX.Element {
  return (
    <div className="flex items-center justify-between gap-2">
      <CardTitle level="h3">{label}</CardTitle>
      <div className="relative z-10 flex shrink-0">
        <EditNodeDialog label={label} nodeId={id} />
        <DeleteNodeDialog label={label} nodeId={id} />
      </div>
    </div>
  )
}

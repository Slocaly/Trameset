import { CardTitle } from '@trameset/canut/card-title'
import { DeleteNodeDialog } from '#src/routes/questions/$groupId/-components/DeleteNodeDialog/DeleteNodeDialog.tsx'
import type { JSX } from 'react'

interface QuestionNodeHeaderProps {
  readonly id: string
  readonly label: string
}

export function NodeHeader({ id, label }: QuestionNodeHeaderProps): JSX.Element {
  return (
    <div className="flex items-center justify-between gap-2">
      <CardTitle level="h3">{label}</CardTitle>
      <DeleteNodeDialog label={label} nodeId={id} />
    </div>
  )
}

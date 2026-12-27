import { CardTitle } from '@trameset/canut/card-title'
import { DeleteQuestionDialog } from '#src/components/DeleteQuestionDialog/DeleteQuestionDialog.tsx'
import type { JSX } from 'react'

interface QuestionNodeHeaderProps {
  readonly id: string
  readonly label: string
}

export function QuestionNodeHeader({ id, label }: QuestionNodeHeaderProps): JSX.Element {
  return (
    <div className="flex items-center justify-between gap-2">
      <CardTitle level="h3">{label}</CardTitle>
      <DeleteQuestionDialog label={label} questionId={id} />
    </div>
  )
}

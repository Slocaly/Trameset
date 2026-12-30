import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { Node } from '@xyflow/react'
import { QuestionPanel } from '#src/routes/interviews/$interviewId/-components/QuestionPanel/QuestionPanel.tsx'

interface ReviewDialogProps {
  readonly interviewId: string
  readonly onClose: () => void
  readonly question?: Node<MindmapLabel> | undefined
}

export function ReviewDialog({ interviewId, onClose, question }: ReviewDialogProps): JSX.Element {
  return (
    <Dialog onOpenChange={onClose} open={question !== undefined} title={question?.data.label ?? ''}>
      {question && (
        <QuestionPanel interviewId={interviewId} key={question.id} nodeId={question.id} />
      )}
    </Dialog>
  )
}

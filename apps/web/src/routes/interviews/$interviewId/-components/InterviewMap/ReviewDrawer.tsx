import { Drawer } from '@trameset/canut/drawer'
import type { JSX } from 'react'
import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { Node } from '@xyflow/react'
import { QuestionPanel } from '#src/routes/interviews/$interviewId/-components/QuestionPanel/QuestionPanel.tsx'

interface ReviewDrawerProps {
  readonly interviewId: string
  readonly onOpenChange: (open: boolean) => void
  readonly open: boolean
  readonly question?: Node<MindmapLabel> | undefined
}

export function ReviewDrawer({
  interviewId,
  onOpenChange,
  open,
  question,
}: ReviewDrawerProps): JSX.Element {
  return (
    <Drawer onOpenChange={onOpenChange} open={open} side="right" title={question?.data.label ?? ''}>
      {question && (
        <QuestionPanel interviewId={interviewId} key={question.id} nodeId={question.id} />
      )}
    </Drawer>
  )
}

import type { JSX } from 'react'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { QuestionPanel } from '#src/routes/interviews/$interviewId/-components/QuestionPanel/QuestionPanel.tsx'
import { SiblingQuestions } from './SiblingQuestions.tsx'
import { useQuestionShortcuts } from './use-question-shortcuts.ts'
import { useSiblingQuestions } from './use-sibling-questions.ts'

interface QuestionViewProps {
  readonly interviewId: string
  readonly node: NodeRecord
}

export function QuestionView({ interviewId, node }: QuestionViewProps): JSX.Element {
  const siblings = useSiblingQuestions(node)
  useQuestionShortcuts({ interviewId, nodeId: node.id, siblings })

  return (
    <>
      <SiblingQuestions interviewId={interviewId} nodeId={node.id} siblings={siblings} />
      <QuestionPanel
        interviewId={interviewId}
        key={node.id}
        nodeId={node.id}
        ratingPlacement="docked"
      />
    </>
  )
}

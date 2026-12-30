import { Button } from '@trameset/canut/button'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { QuestionPanel } from '#src/routes/interviews/$interviewId/-components/QuestionPanel/QuestionPanel.tsx'
import { SiblingQuestions } from './SiblingQuestions.tsx'
import { nextQuestion } from './question-order.ts'
import { useQuestionShortcuts } from './use-question-shortcuts.ts'
import { useTranslation } from 'react-i18next'

interface QuestionViewProps {
  readonly interviewId: string
  readonly node: NodeRecord
  readonly nodes: readonly NodeRecord[]
}

export function QuestionView({ interviewId, node, nodes }: QuestionViewProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const siblings = nodes.filter(
    ({ kind, parentId }) => kind !== 'group' && parentId === node.parentId,
  )
  const next = nextQuestion(nodes, node.id)
  useQuestionShortcuts({ interviewId, nodeId: node.id, siblings })

  return (
    <>
      <SiblingQuestions interviewId={interviewId} nodeId={node.id} siblings={siblings} />
      <QuestionPanel interviewId={interviewId} key={node.id} nodeId={node.id} />
      {next && (
        <Button
          as={
            <Link
              params={{ interviewId }}
              search={{ node: next.id, view: 'list' }}
              to="/interviews/$interviewId"
            />
          }
          variant="secondary"
        >
          {t('page.list.next')}
        </Button>
      )}
    </>
  )
}

import '@xyflow/react/dist/style.css'
import { ConnectionMode, ReactFlow } from '@xyflow/react'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { mindmapEdges, mindmapNodes } from './mindmap.ts'
import { DroppedQuestionDialog } from '#src/components/NewQuestionDialog/DroppedQuestionDialog.tsx'
import type { JSX } from 'react'
import type { MindmapGroup } from './mindmap.ts'
import { QuestionNode } from './QuestionNode.tsx'
import { RootNode } from './RootNode.tsx'
import { questionCollection } from '#src/db/question.collection.ts'
import { useDroppedQuestion } from './use-dropped-question.ts'
import { useTranslation } from 'react-i18next'

interface GroupCanvasProps {
  readonly group: MindmapGroup
}

const nodeTypes = { question: QuestionNode, root: RootNode }

export function GroupCanvas({ group }: GroupCanvasProps): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: questions } = useLiveQuery((query) =>
    query
      .from({ question: questionCollection })
      .where(({ question }) => eq(question.groupId, group.id))
      .orderBy(({ question }) => question.createdAt, 'asc'),
  )

  const { closeDrop, drop, startDrop } = useDroppedQuestion(group)

  return (
    <section
      aria-label={t('canvas.label')}
      className="h-[calc(100vh-14rem)] rounded-lg border border-line"
    >
      <ReactFlow
        connectionMode={ConnectionMode.Loose}
        edges={mindmapEdges(group, questions)}
        fitView
        nodes={mindmapNodes(group, questions)}
        nodesConnectable
        nodesDraggable={false}
        onConnectEnd={startDrop}
        nodeTypes={nodeTypes}
      />
      {drop && <DroppedQuestionDialog drop={drop} onClose={closeDrop} />}
    </section>
  )
}

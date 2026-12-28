import '@xyflow/react/dist/style.css'
import { ConnectionMode, ReactFlow } from '@xyflow/react'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { mindmapEdges, mindmapNodes, questionsAt } from './mindmap.ts'
import type { JSX } from 'react'
import type { MindmapGroup } from './mindmap.ts'
import { NewQuestionDialog } from '#src/components/NewQuestionDialog/NewQuestionDialog.tsx'
import { nodeTypes } from './node-types.ts'
import { questionCollection } from '#src/db/question.collection.ts'
import { useDraggedPositions } from './use-dragged-positions.ts'
import { useDroppedQuestion } from './use-dropped-question.ts'
import { useTranslation } from 'react-i18next'

interface GroupCanvasProps {
  readonly group: MindmapGroup
}

export function GroupCanvas({ group }: GroupCanvasProps): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: questions } = useLiveQuery((query) =>
    query
      .from({ question: questionCollection })
      .where(({ question }) => eq(question.groupId, group.id))
      .orderBy(({ question }) => question.createdAt, 'asc'),
  )

  const { nodes, onNodeDragStop, onNodesChange } = useDraggedPositions(
    mindmapNodes(group, questions),
  )
  const { closeDrop, drop, startDrop } = useDroppedQuestion(group)

  return (
    <section
      aria-label={t('canvas.label')}
      className="h-[calc(100vh-14rem)] rounded-lg border border-line"
    >
      <ReactFlow
        connectionMode={ConnectionMode.Loose}
        edges={mindmapEdges(group, questionsAt(questions, nodes))}
        fitView
        nodes={nodes}
        nodesConnectable
        onConnectEnd={startDrop}
        onNodeDragStop={onNodeDragStop}
        onNodesChange={onNodesChange}
        nodeTypes={nodeTypes}
      />
      {drop && <NewQuestionDialog drop={drop} onClose={closeDrop} />}
    </section>
  )
}

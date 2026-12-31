import '@xyflow/react/dist/style.css'
import { ConnectionMode, ReactFlow } from '@xyflow/react'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { mindmapEdges, mindmapNodes, nodesAt } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { JSX } from 'react'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import { NewNodeDialog } from '#src/routes/questions/$groupId/-components/NewNodeDialog/NewNodeDialog.tsx'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { nodeTypes } from './node-types.ts'
import { useDraggedPositions } from './use-dragged-positions.ts'
import { useDroppedNode } from './use-dropped-node.ts'
import { useTranslation } from 'react-i18next'

interface GroupCanvasProps {
  readonly group: MindmapGroup
}

export function GroupCanvas({ group }: GroupCanvasProps): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: questions } = useLiveQuery((query) =>
    query
      .from({ question: nodeCollection })
      .where(({ question }) => eq(question.groupId, group.id))
      .orderBy(({ question }) => question.createdAt, 'asc'),
  )

  const { nodes, onNodeDragStop, onNodesChange } = useDraggedPositions(
    mindmapNodes(group, questions),
  )
  const { closeDrop, drop, startDrop } = useDroppedNode(group)

  return (
    <section
      aria-label={t('canvas.label')}
      className="h-[calc(100vh-14rem)] rounded-lg border border-line [&_.react-flow\\_\\_handle]:after:absolute [&_.react-flow\\_\\_handle]:after:-inset-5"
    >
      <ReactFlow
        connectionMode={ConnectionMode.Loose}
        edges={mindmapEdges(group, nodesAt(questions, nodes))}
        fitView
        nodes={nodes}
        nodesConnectable
        onConnectEnd={startDrop}
        onNodeDragStop={onNodeDragStop}
        onNodesChange={onNodesChange}
        nodeTypes={nodeTypes}
      />
      {drop && <NewNodeDialog drop={drop} onClose={closeDrop} />}
    </section>
  )
}

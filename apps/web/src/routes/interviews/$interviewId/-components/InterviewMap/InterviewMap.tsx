import '@xyflow/react/dist/style.css'
import { ConnectionMode, ReactFlow } from '@xyflow/react'
import type { MindmapGroup, MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { mindmapEdges, mindmapNodes } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { JSX } from 'react'
import type { Node } from '@xyflow/react'
import { ReviewDialog } from './ReviewDialog.tsx'
import { interviewNodeTypes } from './interview-node-types.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useAnswerRatings } from '#src/routes/interviews/$interviewId/-db/use-answer-ratings.ts'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const FIT_VIEW = { maxZoom: 1.2, minZoom: 0.7 }

interface InterviewMapProps {
  readonly deck: MindmapGroup
  readonly interviewId: string
}

export function InterviewMap({ deck, interviewId }: InterviewMapProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { data: questions } = useLiveQuery((query) =>
    query
      .from({ question: nodeCollection })
      .where(({ question }) => eq(question.groupId, deck.id))
      .orderBy(({ question }) => question.createdAt, 'asc'),
  )
  const ratings = useAnswerRatings(interviewId)
  const [reviewed, setReviewed] = useState<Node<MindmapLabel>>()
  const nodes = mindmapNodes(deck, questions).map((node) =>
    Object.assign(node, { data: { label: node.data.label, rating: ratings.get(node.id) } }),
  )

  const review = (_event: unknown, node: Node<MindmapLabel>): void => {
    if (node.type === 'question') {
      setReviewed(node)
    }
  }

  const closeReview = (): void => {
    setReviewed(undefined)
  }

  return (
    <section aria-label={t('page.map')} className="h-full [&_.react-flow\\_\\_handle]:opacity-0">
      <ReactFlow
        connectionMode={ConnectionMode.Loose}
        edges={mindmapEdges(deck, questions)}
        fitView
        fitViewOptions={FIT_VIEW}
        nodes={nodes}
        nodesConnectable={false}
        nodesDraggable={false}
        nodesFocusable={false}
        nodeTypes={interviewNodeTypes}
        onNodeClick={review}
      />
      <ReviewDialog interviewId={interviewId} onClose={closeReview} question={reviewed} />
    </section>
  )
}

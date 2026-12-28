import '@xyflow/react/dist/style.css'
import { ConnectionMode, ReactFlow } from '@xyflow/react'
import type { MindmapGroup, MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { JSX } from 'react'
import type { Node } from '@xyflow/react'
import { RatingClouds } from './RatingClouds.tsx'
import { ReviewDialog } from './ReviewDialog.tsx'
import { interviewNodeTypes } from './interview-node-types.ts'
import { useInterviewGraph } from './use-interview-graph.ts'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const FIT_VIEW = { maxZoom: 1.2, minZoom: 0.7 }

interface InterviewMapProps {
  readonly deck: MindmapGroup
  readonly interviewId: string
}

export function InterviewMap({ deck, interviewId }: InterviewMapProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { edges, nodes } = useInterviewGraph(deck, interviewId)
  const [reviewed, setReviewed] = useState<Node<MindmapLabel>>()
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
        edges={edges}
        fitView
        fitViewOptions={FIT_VIEW}
        minZoom={0.1}
        nodes={nodes}
        nodesConnectable={false}
        nodesDraggable={false}
        nodesFocusable={false}
        nodeTypes={interviewNodeTypes}
        onNodeClick={review}
      >
        <RatingClouds nodes={nodes} />
      </ReactFlow>
      <ReviewDialog interviewId={interviewId} onClose={closeReview} question={reviewed} />
    </section>
  )
}

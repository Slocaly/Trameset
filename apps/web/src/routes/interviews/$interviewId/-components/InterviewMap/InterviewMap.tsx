import '@xyflow/react/dist/style.css'
import { ConnectionMode, ReactFlow } from '@xyflow/react'
import type { MindmapGroup, MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import { FIT_VIEW } from './fit-view.ts'
import { InterviewToolbar } from './InterviewToolbar.tsx'
import type { JSX } from 'react'
import type { Node } from '@xyflow/react'
import { RatingClouds } from './RatingClouds.tsx'
import { ReviewDialog } from './ReviewDialog.tsx'
import { interviewNodeTypes } from './interview-node-types.ts'
import { useInterviewGraph } from './use-interview-graph.ts'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface InterviewMapProps {
  readonly deck: MindmapGroup
  readonly finished: boolean
  readonly interviewId: string
}

export function InterviewMap({ deck, finished, interviewId }: InterviewMapProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { edges, nodes } = useInterviewGraph(deck, interviewId)
  const [reviewed, setReviewed] = useState<Node<MindmapLabel>>()
  const [cloudsShown, setCloudsShown] = useState(false)
  const toggleClouds = (): void => {
    setCloudsShown((shown) => !shown)
  }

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
        {cloudsShown ? <RatingClouds nodes={nodes} /> : undefined}
        <InterviewToolbar
          finished={finished}
          interviewId={interviewId}
          cloudsShown={cloudsShown}
          onToggleClouds={toggleClouds}
        />
      </ReactFlow>
      <ReviewDialog interviewId={interviewId} onClose={closeReview} question={reviewed} />
    </section>
  )
}

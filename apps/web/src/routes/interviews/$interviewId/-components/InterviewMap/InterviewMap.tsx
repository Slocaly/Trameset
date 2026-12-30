import '@xyflow/react/dist/style.css'
import { ConnectionMode, ReactFlow } from '@xyflow/react'
import { FIT_VIEW } from './fit-view.ts'
import type { InterviewGraphSource } from './use-interview-graph.ts'
import { InterviewToolbar } from './InterviewToolbar.tsx'
import type { JSX } from 'react'
import { RatingClouds } from './RatingClouds.tsx'
import { ReviewDialog } from './ReviewDialog.tsx'
import { interviewNodeTypes } from './interview-node-types.ts'
import { useInterviewGraph } from './use-interview-graph.ts'
import { useMapState } from './use-map-state.ts'
import { useTranslation } from 'react-i18next'

interface InterviewMapProps extends InterviewGraphSource {
  readonly finished: boolean
  readonly nodeId?: string | undefined
  readonly onSelect: (nodeId: string) => void
}

export function InterviewMap({
  deck,
  finished,
  interviewId,
  nodeId,
  onSelect,
  unfolding,
}: InterviewMapProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { edges, nodes } = useInterviewGraph({ deck, interviewId, unfolding })
  const { closeReview, cloudsShown, review, reviewed, toggleClouds } = useMapState(onSelect)
  const focused = nodes.filter(({ id }) => id === nodeId)

  return (
    <section aria-label={t('page.map')} className="h-full [&_.react-flow\\_\\_handle]:opacity-0">
      <ReactFlow
        connectionMode={ConnectionMode.Loose}
        edges={edges}
        fitView
        fitViewOptions={focused.length > 0 ? { ...FIT_VIEW, nodes: focused } : FIT_VIEW}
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

import type { Interview } from '#src/routes/interviews/-db/interview.collection.ts'
import { InterviewControls } from './InterviewControls.tsx'
import { InterviewMap } from './InterviewMap/InterviewMap.tsx'
import type { JSX } from 'react'
import { ListView } from './ListView/ListView.tsx'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { nodePath } from './ListView/node-path.ts'
import { useNavigate } from '@tanstack/react-router'
import { useUnfoldedNodes } from '#src/routes/interviews/$interviewId/-db/use-unfolded-nodes.ts'

interface InterviewViewProps {
  readonly deck: MindmapGroup
  readonly interview: Interview
  readonly nodeId?: string | undefined
  readonly view?: 'list' | 'map' | undefined
}

export function InterviewView({
  deck,
  interview,
  nodeId,
  view = 'list',
}: InterviewViewProps): JSX.Element {
  const navigate = useNavigate()
  const unfolding = useUnfoldedNodes(interview.id)
  const finished = interview.status === 'finished'
  const show = (next: 'list' | 'map', node: string | undefined, replace: boolean): void => {
    void navigate({
      params: { interviewId: interview.id },
      replace,
      search: { node, view: next },
      to: '/interviews/$interviewId',
    })
  }
  const changeView = (next: 'list' | 'map'): void => {
    unfolding.unfold(nodePath(nodeCollection.toArray, nodeId).map(({ id }) => id))
    show(next, nodeId, false)
  }
  const select = (id: string): void => {
    show('map', id, true)
  }

  return (
    <>
      <InterviewControls
        finished={finished}
        interviewId={interview.id}
        onViewChange={changeView}
        view={view}
      />
      {view === 'list' ? (
        <ListView deck={deck} interviewId={interview.id} nodeId={nodeId} unfolding={unfolding} />
      ) : (
        <InterviewMap
          deck={deck}
          interviewId={interview.id}
          nodeId={nodeId}
          onSelect={select}
          unfolding={unfolding}
        />
      )}
    </>
  )
}

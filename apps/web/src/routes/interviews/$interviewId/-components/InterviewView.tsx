import type { Interview } from '#src/routes/interviews/-db/interview.collection.ts'
import { InterviewMap } from './InterviewMap/InterviewMap.tsx'
import type { JSX } from 'react'
import { ListView } from './ListView/ListView.tsx'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'

interface InterviewViewProps {
  readonly deck: MindmapGroup
  readonly interview: Interview
  readonly nodeId?: string | undefined
  readonly view?: 'list' | 'map' | undefined
}

export function InterviewView({ deck, interview, nodeId, view }: InterviewViewProps): JSX.Element {
  if (view === 'list') {
    return <ListView deck={deck} interviewId={interview.id} nodeId={nodeId} />
  }

  return (
    <InterviewMap
      deck={deck}
      finished={interview.status === 'finished'}
      interviewId={interview.id}
    />
  )
}

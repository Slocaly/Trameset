import { ChildNodes } from './ChildNodes.tsx'
import type { JSX } from 'react'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import { NodeBreadcrumb } from './NodeBreadcrumb.tsx'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { QuestionView } from './QuestionView.tsx'
import { nodePath } from './node-path.ts'

interface CurrentLevelProps {
  readonly deck: MindmapGroup
  readonly interviewId: string
  readonly nodeId?: string | undefined
  readonly nodes: readonly NodeRecord[]
}

export function CurrentLevel({ deck, interviewId, nodeId, nodes }: CurrentLevelProps): JSX.Element {
  const path = nodePath(nodes, nodeId)
  const [current] = path.toReversed()

  return (
    <div className="mx-auto grid min-h-0 w-full max-w-2xl content-start gap-4 overflow-y-auto px-4 pt-4 pb-32 md:pt-16 md:pb-4">
      <NodeBreadcrumb deck={deck} interviewId={interviewId} path={path} />
      <h2 className="text-xl font-semibold">{current?.text ?? deck.name}</h2>
      {current && current.kind !== 'group' && (
        <QuestionView interviewId={interviewId} node={current} />
      )}
      <ChildNodes
        interviewId={interviewId}
        nodes={nodes.filter(({ parentId }) => parentId === current?.id)}
      />
    </div>
  )
}

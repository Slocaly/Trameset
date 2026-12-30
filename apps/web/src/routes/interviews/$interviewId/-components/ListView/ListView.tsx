import { eq, useLiveQuery } from '@tanstack/react-db'
import { ChildNodes } from './ChildNodes.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import { NodeBreadcrumb } from './NodeBreadcrumb.tsx'
import { QuestionPanel } from '#src/routes/interviews/$interviewId/-components/QuestionPanel/QuestionPanel.tsx'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { nodePath } from './node-path.ts'
import { useTranslation } from 'react-i18next'

interface ListViewProps {
  readonly deck: MindmapGroup
  readonly interviewId: string
  readonly nodeId?: string | undefined
}

export function ListView({ deck, interviewId, nodeId }: ListViewProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { data: nodes, isLoading } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .where(({ node }) => eq(node.groupId, deck.id))
      .orderBy(({ node }) => node.createdAt, 'asc'),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  const path = nodePath(nodes, nodeId)
  const [current] = path.toReversed()

  return (
    <div className="mx-auto grid h-full max-w-2xl content-start gap-4 overflow-y-auto px-4 pt-16 pb-4">
      <NodeBreadcrumb deck={deck} interviewId={interviewId} path={path} />
      <h2 className="text-xl font-semibold">{current?.text ?? deck.name}</h2>
      {current && current.kind !== 'group' && (
        <QuestionPanel interviewId={interviewId} key={current.id} nodeId={current.id} />
      )}
      <ChildNodes
        interviewId={interviewId}
        nodes={nodes.filter(({ parentId }) => parentId === current?.id)}
      />
    </div>
  )
}

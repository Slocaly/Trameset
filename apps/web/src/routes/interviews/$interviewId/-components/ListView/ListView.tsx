import { eq, useLiveQuery } from '@tanstack/react-db'
import { CurrentLevel } from './CurrentLevel.tsx'
import { DeckTreePanel } from './DeckTreePanel.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { UnfoldedNodes } from '#src/routes/interviews/$interviewId/-components/InterviewMap/use-unfolded-nodes.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface ListViewProps {
  readonly deck: MindmapGroup
  readonly interviewId: string
  readonly nodeId?: string | undefined
  readonly unfolding: UnfoldedNodes
}

export function ListView({ deck, interviewId, nodeId, unfolding }: ListViewProps): JSX.Element {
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

  return (
    <div className="grid h-full grid-rows-[auto_1fr] md:grid-cols-[18rem_1fr] md:grid-rows-1">
      <DeckTreePanel
        deck={deck}
        interviewId={interviewId}
        nodeId={nodeId}
        nodes={nodes}
        unfolding={unfolding}
      />
      <CurrentLevel deck={deck} interviewId={interviewId} nodeId={nodeId} nodes={nodes} />
    </div>
  )
}

import { eq, useLiveQuery } from '@tanstack/react-db'
import { ChildNodes } from './ChildNodes.tsx'
import { CurrentNode } from './CurrentNode.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { ParentLink } from './ParentLink.tsx'
import type { QuestionGroup } from '#src/routes/questions/-db/question-group.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useSearch } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

interface NodeNavigatorProps {
  readonly deck: QuestionGroup
  readonly interviewId: string
}

export function NodeNavigator({ deck, interviewId }: NodeNavigatorProps): JSX.Element {
  const { node: nodeId } = useSearch({ from: '/interviews/$interviewId/' })
  const { t } = useTranslation('interviews')
  const { data: nodes, isLoading } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .where(({ node }) => eq(node.groupId, deck.id))
      .orderBy(({ node }) => node.createdAt),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  const current = nodes.find((node) => node.id === nodeId)
  const parent = nodes.find((node) => node.id === current?.parentId)

  return (
    <div className="grid gap-8">
      <div className="grid gap-2">
        {current && (
          <ParentLink
            interviewId={interviewId}
            label={parent?.text ?? deck.name}
            nodeId={parent?.id}
          />
        )}
        <CurrentNode
          interviewId={interviewId}
          label={current?.text ?? deck.name}
          questionId={current && current.kind !== 'group' ? current.id : undefined}
        />
      </div>
      <ChildNodes deckNodes={nodes} interviewId={interviewId} parentId={current?.id} />
    </div>
  )
}

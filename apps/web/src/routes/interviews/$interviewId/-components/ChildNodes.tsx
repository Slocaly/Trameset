import { eq, useLiveQuery } from '@tanstack/react-db'
import { Card } from '@trameset/canut/card'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { LoadingState } from '@trameset/canut/loading-state'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { NodeSummary } from './NodeSummary.tsx'
import { answerRatingCollection } from '#src/routes/interviews/$interviewId/-db/answer-rating.collection.ts'
import { useTranslation } from 'react-i18next'

interface ChildNodesProps {
  readonly deckNodes: readonly NodeRecord[]
  readonly interviewId: string
  readonly parentId?: string | undefined
}

export function ChildNodes({ deckNodes, interviewId, parentId }: ChildNodesProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { data: answerRatings, isLoading } = useLiveQuery((query) =>
    query
      .from({ answerRating: answerRatingCollection })
      .where(({ answerRating }) => eq(answerRating.interviewId, interviewId)),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  return (
    <nav aria-label={t('page.children')} className="grid gap-2">
      {deckNodes
        .filter((node) => node.parentId === parentId)
        .map((node) => (
          <Card
            as={
              <Link
                params={{ interviewId }}
                search={{ node: node.id }}
                to="/interviews/$interviewId"
              />
            }
            key={node.id}
            variant={node.kind === 'group' ? 'muted' : 'default'}
          >
            <NodeSummary
              childCount={deckNodes.filter((child) => child.parentId === node.id).length}
              kind={node.kind ?? 'question'}
              label={node.text}
              rating={answerRatings.find((row) => row.nodeId === node.id)?.rating}
            />
          </Card>
        ))}
    </nav>
  )
}

import { createFileRoute, useParams } from '@tanstack/react-router'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { InterviewHeader } from './-components/InterviewHeader.tsx'
import { InterviewNotFound } from './-components/InterviewNotFound.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { NodeNavigator } from './-components/NodeNavigator.tsx'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { useTranslation } from 'react-i18next'

interface InterviewSearch {
  readonly node?: string | undefined
}

function validateSearch({ node }: Record<string, unknown>): InterviewSearch {
  return typeof node === 'string' ? { node } : {}
}

function InterviewPage(): JSX.Element {
  const { interviewId } = useParams({ from: '/interviews/$interviewId/' })
  const { t } = useTranslation('interviews')
  const { data: result, isLoading } = useLiveQuery((query) =>
    query
      .from({ interview: interviewCollection })
      .leftJoin({ deck: questionGroupCollection }, ({ deck, interview }) =>
        eq(interview.deckId, deck.id),
      )
      .where(({ interview }) => eq(interview.id, interviewId))
      .findOne(),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  if (!result) {
    return <InterviewNotFound />
  }

  const { deck, interview } = result

  return (
    <div className="mx-auto grid max-w-2xl gap-6">
      <InterviewHeader intervieweeName={interview.intervieweeName} />
      {deck ? (
        <NodeNavigator deck={deck} interviewId={interview.id} />
      ) : (
        <p className="text-center text-fg-muted">{t('deckMissing')}</p>
      )}
    </div>
  )
}

export const Route = createFileRoute('/interviews/$interviewId/')({
  component: InterviewPage,
  validateSearch,
})

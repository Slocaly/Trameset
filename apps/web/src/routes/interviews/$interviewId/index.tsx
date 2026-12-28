import { createFileRoute, useParams } from '@tanstack/react-router'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { InterviewHeader } from './-components/InterviewHeader.tsx'
import { InterviewMap } from './-components/InterviewMap/InterviewMap.tsx'
import { InterviewNotFound } from './-components/InterviewNotFound.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { useTranslation } from 'react-i18next'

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
    <div className="relative h-full">
      <div className="absolute top-4 left-4 z-10">
        <InterviewHeader intervieweeName={interview.intervieweeName} />
      </div>
      {deck ? (
        <InterviewMap
          deck={deck}
          finished={interview.status === 'finished'}
          interviewId={interview.id}
        />
      ) : (
        <p className="pt-24 text-center text-fg-muted">{t('deckMissing')}</p>
      )}
    </div>
  )
}

export const Route = createFileRoute('/interviews/$interviewId/')({
  component: InterviewPage,
})

import { eq, useLiveQuery } from '@tanstack/react-db'
import { InterviewListItem } from './InterviewListItem.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { NoInterviews } from './NoInterviews.tsx'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { useTranslation } from 'react-i18next'

export function InterviewList(): JSX.Element {
  const { t } = useTranslation('interviews')
  const { data: interviews, isLoading } = useLiveQuery((query) =>
    query
      .from({ interview: interviewCollection })
      .leftJoin({ group: questionGroupCollection }, ({ group, interview }) =>
        eq(interview.deckId, group.id),
      )
      .orderBy(({ interview }) => interview.date, 'desc'),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  if (interviews.length === 0) {
    return <NoInterviews />
  }

  return (
    <ul aria-label={t('listLabel')} className="grid gap-3">
      {interviews.map(({ group, interview }) => (
        <InterviewListItem
          date={interview.date}
          finished={interview.status === 'finished'}
          deckName={group?.name ?? t('deckMissing')}
          id={interview.id}
          intervieweeName={interview.intervieweeName}
          key={interview.id}
        />
      ))}
    </ul>
  )
}

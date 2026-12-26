import { eq, useLiveQuery } from '@tanstack/react-db'
import { GroupHeader } from './GroupHeader.tsx'
import { GroupNotFound } from './GroupNotFound.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { questionGroupCollection } from '#src/db/question-group.collection.ts'
import { useTranslation } from 'react-i18next'

interface GroupPageProps {
  readonly groupId: string
}

export function GroupPage({ groupId }: GroupPageProps): JSX.Element {
  const { t: translate } = useTranslation('questions')
  const { data: group, isLoading } = useLiveQuery((query) =>
    query
      .from({ group: questionGroupCollection })
      .where(({ group: row }) => eq(row.id, groupId))
      .findOne(),
  )

  if (isLoading) {
    return <LoadingState>{translate('loading')}</LoadingState>
  }

  if (!group) {
    return <GroupNotFound />
  }

  return <GroupHeader name={group.name} />
}

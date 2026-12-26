import { eq, useLiveQuery } from '@tanstack/react-db'
import { GroupCanvas } from '#src/components/GroupCanvas/GroupCanvas.tsx'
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
  const { t } = useTranslation('questions')
  const { data: group, isLoading } = useLiveQuery((query) =>
    query
      .from({ group: questionGroupCollection })
      .where(({ group: row }) => eq(row.id, groupId))
      .findOne(),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  if (!group) {
    return <GroupNotFound />
  }

  return (
    <div className="grid gap-6">
      <GroupHeader name={group.name} />
      <GroupCanvas group={group} />
    </div>
  )
}

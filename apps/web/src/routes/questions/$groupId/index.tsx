import { createFileRoute, useParams } from '@tanstack/react-router'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { GroupCanvas } from './-components/GroupCanvas/GroupCanvas.tsx'
import { GroupHeader } from './-components/GroupHeader.tsx'
import { GroupNotFound } from './-components/GroupNotFound.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { useTranslation } from 'react-i18next'

function GroupPage(): JSX.Element {
  const { groupId } = useParams({ from: '/questions/$groupId/' })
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

export const Route = createFileRoute('/questions/$groupId/')({ component: GroupPage })

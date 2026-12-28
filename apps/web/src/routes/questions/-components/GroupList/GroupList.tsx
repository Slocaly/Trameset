import { GroupListItem } from './GroupListItem.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { NoGroups } from './NoGroups.tsx'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { useLiveQuery } from '@tanstack/react-db'
import { useTranslation } from 'react-i18next'

export function GroupList(): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: groups, isLoading } = useLiveQuery((query) =>
    query.from({ group: questionGroupCollection }).orderBy(({ group }) => group.createdAt, 'desc'),
  )
  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  if (groups.length === 0) {
    return <NoGroups />
  }

  return (
    <ul aria-label={t('listLabel')} className="grid gap-3">
      {groups.map((group) => (
        <GroupListItem id={group.id} key={group.id} name={group.name} />
      ))}
    </ul>
  )
}

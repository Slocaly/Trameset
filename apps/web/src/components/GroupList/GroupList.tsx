import { GroupListItem } from './GroupListItem.tsx'
import type { JSX } from 'react'
import { NoGroups } from './NoGroups.tsx'
import { groupCollection } from '#src/db/groups.ts'
import { useLiveQuery } from '@tanstack/react-db'
import { useTranslation } from 'react-i18next'

export function GroupList(): JSX.Element {
  const { t: translate } = useTranslation()
  const { data: groups } = useLiveQuery((query) =>
    query.from({ group: groupCollection }).orderBy(({ group }) => group.createdAt, 'desc'),
  )
  const [firstGroup] = groups

  if (firstGroup === undefined) {
    return <NoGroups />
  }

  return (
    <ul aria-label={translate('pages.questions.listLabel')} className="grid gap-3">
      {groups.map((group) => (
        <GroupListItem key={group.id} name={group.name} />
      ))}
    </ul>
  )
}

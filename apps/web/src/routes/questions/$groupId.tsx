import { createFileRoute, useParams } from '@tanstack/react-router'
import { GroupPage } from '#src/components/GroupPage/GroupPage.tsx'
import type { JSX } from 'react'

function GroupRoute(): JSX.Element {
  const { groupId } = useParams({ from: '/questions/$groupId' })

  return <GroupPage groupId={groupId} />
}

export const Route = createFileRoute('/questions/$groupId')({ component: GroupRoute })

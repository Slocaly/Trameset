import { GroupList } from '#src/routes/questions/-components/GroupList/GroupList.tsx'
import type { JSX } from 'react'
import { QuestionsHeader } from '#src/routes/questions/-components/QuestionsHeader.tsx'
import { createFileRoute } from '@tanstack/react-router'

function QuestionsPage(): JSX.Element {
  return (
    <div className="grid gap-6">
      <QuestionsHeader />
      <GroupList />
    </div>
  )
}

export const Route = createFileRoute('/questions/')({ component: QuestionsPage })

import { GroupList } from '#src/routes/questions/-components/GroupList/GroupList.tsx'
import type { JSX } from 'react'
import { NewGroupDialog } from '#src/routes/questions/-components/NewGroupDialog/NewGroupDialog.tsx'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function QuestionsPage(): JSX.Element {
  const { t } = useTranslation('questions')

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t('title')}</h1>
        <NewGroupDialog />
      </div>
      <GroupList />
    </div>
  )
}

export const Route = createFileRoute('/questions/')({ component: QuestionsPage })

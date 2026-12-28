import { InterviewList } from '#src/routes/interviews/-components/InterviewList/InterviewList.tsx'
import type { JSX } from 'react'
import { NewInterviewDialog } from '#src/routes/interviews/-components/NewInterviewDialog/NewInterviewDialog.tsx'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

function InterviewsPage(): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t('title')}</h1>
        <NewInterviewDialog />
      </div>
      <InterviewList />
    </div>
  )
}

export const Route = createFileRoute('/interviews/')({ component: InterviewsPage })

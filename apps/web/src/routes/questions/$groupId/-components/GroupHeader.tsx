import { ArrowLeft } from 'lucide-react'
import { ExportDeckButton } from './ExportDeckButton/ExportDeckButton.tsx'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { QuestionGroup } from '#src/routes/questions/-db/question-group.collection.ts'
import { useTranslation } from 'react-i18next'

interface GroupHeaderProps {
  readonly group: QuestionGroup
}

export function GroupHeader({ group }: GroupHeaderProps): JSX.Element {
  const { t } = useTranslation('questions')

  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2 text-fg-muted">
        <ArrowLeft aria-hidden="true" size={16} />
        <Link to="/questions">{t('group.back')}</Link>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{group.name}</h1>
        <ExportDeckButton group={group} />
      </div>
    </div>
  )
}

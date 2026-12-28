import { ImportDeck } from './ImportDeck/ImportDeck.tsx'
import type { JSX } from 'react'
import { NewGroupDialog } from './NewGroupDialog/NewGroupDialog.tsx'
import { useTranslation } from 'react-i18next'

export function QuestionsHeader(): JSX.Element {
  const { t } = useTranslation('questions')

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-semibold">{t('title')}</h1>
      <div className="flex gap-2">
        <ImportDeck />
        <NewGroupDialog />
      </div>
    </div>
  )
}

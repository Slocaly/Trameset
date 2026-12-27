import { Button } from '@trameset/canut/button'
import type { JSX } from 'react'
import { questionCollection } from '#src/db/question.collection.ts'
import { subtreeIds } from './subtree-ids.ts'
import { useLiveQuery } from '@tanstack/react-db'
import { useTranslation } from 'react-i18next'

interface DeleteQuestionConfirmationProps {
  readonly onDone: () => void
  readonly questionId: string
}

export function DeleteQuestionConfirmation({
  onDone,
  questionId,
}: DeleteQuestionConfirmationProps): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: questions } = useLiveQuery((query) => query.from({ question: questionCollection }))
  const ids = subtreeIds(questions, questionId)
  const branches = ids.filter((id) => id !== questionId).length

  const confirm = (): void => {
    questionCollection.delete(ids)
    onDone()
  }

  return (
    <div className="grid gap-4">
      <p>{branches === 0 ? t('delete.alone') : t('delete.withBranches', { count: branches })}</p>
      <div className="flex justify-end gap-2">
        <Button onClick={onDone} variant="secondary">
          {t('delete.cancel')}
        </Button>
        <Button onClick={confirm}>{t('delete.confirm')}</Button>
      </div>
    </div>
  )
}

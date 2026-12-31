import type { JSX } from 'react'
import { ToAskList } from './ToAskList.tsx'
import { useQuestionsToAsk } from '#src/routes/interviews/$interviewId/-db/use-questions-to-ask.ts'
import { useTranslation } from 'react-i18next'

interface ToAskPanelProps {
  readonly deckId: string
  readonly interviewId: string
  readonly onSelect?: (() => void) | undefined
}

export function ToAskPanel({ deckId, interviewId, onSelect }: ToAskPanelProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const questions = useQuestionsToAsk(interviewId, deckId)
  const asked = questions.filter(({ rating }) => rating !== undefined).length

  return (
    <div className="grid gap-2">
      <p className="text-sm text-fg-muted">
        {t('page.toAsk.asked_count', { count: asked, total: questions.length })}
      </p>
      <ToAskList interviewId={interviewId} onSelect={onSelect} questions={questions} />
    </div>
  )
}

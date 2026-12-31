import { Badge } from '@trameset/canut/badge'
import type { JSX } from 'react'
import { Tab } from '@trameset/canut/tab'
import { useQuestionsToAsk } from '#src/routes/interviews/$interviewId/-db/use-questions-to-ask.ts'
import { useTranslation } from 'react-i18next'

interface ToAskTabProps {
  readonly deckId: string
  readonly interviewId: string
}

export function ToAskTab({ deckId, interviewId }: ToAskTabProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const questions = useQuestionsToAsk(interviewId, deckId)
  const remaining = questions.filter(({ rating }) => rating === undefined).length

  return (
    <Tab value="toAsk">
      {t('page.toAsk.tab')}{' '}
      <Badge variant={remaining === 0 ? 'neutral' : 'danger'}>{remaining}</Badge>
    </Tab>
  )
}

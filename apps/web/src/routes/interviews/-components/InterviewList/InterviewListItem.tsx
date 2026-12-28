import { Card } from '@trameset/canut/card'
import { CardDescription } from '@trameset/canut/card-description'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

interface InterviewListItemProps {
  readonly date: string
  readonly deckName: string
  readonly finished: boolean
  readonly id: string
  readonly intervieweeName: string
}

export function InterviewListItem({
  date,
  deckName,
  finished,
  id,
  intervieweeName,
}: InterviewListItemProps): JSX.Element {
  const { i18n, t } = useTranslation('interviews')
  const formattedDate = new Date(`${date}T00:00`).toLocaleDateString(i18n.language, {
    dateStyle: 'long',
  })

  const summary = `${deckName} · ${formattedDate}`

  const interviewLink = <Link params={{ interviewId: id }} to="/interviews/$interviewId" />

  return (
    <li>
      <Card as={interviewLink}>
        <CardTitle level="h2">{intervieweeName}</CardTitle>
        <CardDescription>{finished ? `${summary} · ${t('finished')}` : summary}</CardDescription>
      </Card>
    </li>
  )
}

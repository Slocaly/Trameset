import { Card } from '@trameset/canut/card'
import { CardDescription } from '@trameset/canut/card-description'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

interface InterviewListItemProps {
  readonly date: string
  readonly deckName: string
  readonly intervieweeName: string
}

export function InterviewListItem({
  date,
  deckName,
  intervieweeName,
}: InterviewListItemProps): JSX.Element {
  const { i18n } = useTranslation('interviews')
  const formattedDate = new Date(`${date}T00:00`).toLocaleDateString(i18n.language, {
    dateStyle: 'long',
  })

  return (
    <li>
      <Card>
        <CardTitle level="h2">{intervieweeName}</CardTitle>
        <CardDescription>{`${deckName} · ${formattedDate}`}</CardDescription>
      </Card>
    </li>
  )
}

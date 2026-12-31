import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { List } from '@trameset/canut/list'
import { ListItem } from '@trameset/canut/list-item'
import type { QuestionToAsk } from '#src/routes/interviews/$interviewId/-db/use-questions-to-ask.ts'
import { useTranslation } from 'react-i18next'

interface ToAskListProps {
  readonly interviewId: string
  readonly onSelect?: (() => void) | undefined
  readonly questions: readonly QuestionToAsk[]
}

export function ToAskList({ interviewId, onSelect, questions }: ToAskListProps): JSX.Element {
  const { t } = useTranslation('interviews')

  if (questions.length === 0) {
    return <p className="text-sm text-fg-muted">{t('page.toAsk.empty')}</p>
  }

  return (
    <List aria-label={t('page.toAsk.label')}>
      {questions.map(({ id, mustAsk, rating, text }) => (
        <ListItem
          as={
            <Link
              onClick={onSelect}
              params={{ interviewId }}
              search={{ node: id, view: 'list' }}
              to="/interviews/$interviewId"
            />
          }
          description={[
            mustAsk === true ? t('page.toAsk.mustAsk') : t('page.toAsk.pinned'),
            ...(rating === undefined ? [] : [t('page.toAsk.asked')]),
          ].join(' · ')}
          key={id}
        >
          {text}
        </ListItem>
      ))}
    </List>
  )
}

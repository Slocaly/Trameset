import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { List } from '@trameset/canut/list'
import { ListItem } from '@trameset/canut/list-item'
import type { ReportedQuestion } from '#src/routes/interviews/$interviewId/-db/use-report.ts'

interface ReportListProps {
  readonly describe?: ((question: ReportedQuestion) => string | undefined) | undefined
  readonly interviewId: string
  readonly label: string
  readonly onSelect?: (() => void) | undefined
  readonly questions: readonly ReportedQuestion[]
}

export function ReportList(props: ReportListProps): JSX.Element {
  const { describe, interviewId, label, onSelect, questions } = props

  return (
    <List aria-label={label}>
      {questions.map((question) => (
        <ListItem
          as={
            <Link
              onClick={onSelect}
              params={{ interviewId }}
              search={{ node: question.id, view: 'list' }}
              to="/interviews/$interviewId"
            />
          }
          description={describe?.(question)}
          key={question.id}
        >
          {question.text}
        </ListItem>
      ))}
    </List>
  )
}

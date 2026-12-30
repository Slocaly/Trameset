import { ChipList } from '@trameset/canut/chip-list'
import { ChipListItem } from '@trameset/canut/chip-list-item'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface SiblingQuestionsProps {
  readonly interviewId: string
  readonly nodeId: string
  readonly siblings: readonly NodeRecord[]
}

export function SiblingQuestions({
  interviewId,
  nodeId,
  siblings,
}: SiblingQuestionsProps): JSX.Element | undefined {
  const { t } = useTranslation('interviews')

  if (!siblings.some(({ id }) => id !== nodeId)) {
    return undefined
  }

  return (
    <ChipList aria-label={t('page.list.siblings')}>
      {siblings.map(({ id, text }) => (
        <ChipListItem
          aria-current={id === nodeId ? 'page' : undefined}
          as={
            <Link
              params={{ interviewId }}
              search={{ node: id, view: 'list' }}
              to="/interviews/$interviewId"
            />
          }
          key={id}
        >
          {text}
        </ChipListItem>
      ))}
    </ChipList>
  )
}

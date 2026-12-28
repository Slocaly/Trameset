import type { JSX } from 'react'
import { Select } from '@trameset/canut/select'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { useLiveQuery } from '@tanstack/react-db'
import { useTranslation } from 'react-i18next'

interface DeckControlProps {
  readonly onChange?: ((deckId: string) => void) | undefined
  readonly value?: string | undefined
}

export function DeckControl({ onChange, value }: DeckControlProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const { data: groups } = useLiveQuery((query) =>
    query.from({ group: questionGroupCollection }).orderBy(({ group }) => group.name),
  )
  const options = groups.map((group) => ({ label: group.name, value: group.id }))

  return (
    <Select
      aria-label={t('new.deck')}
      onValueChange={onChange}
      options={options}
      placeholder={t('new.deckPlaceholder')}
      value={value}
    />
  )
}

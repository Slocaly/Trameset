import { DeckControl } from './DeckControl.tsx'
import { FormField } from '#src/routes/-components/FormField/FormField.tsx'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function DeckField(): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <FormField label={t('new.deck')} name="deckId">
      <DeckControl />
    </FormField>
  )
}

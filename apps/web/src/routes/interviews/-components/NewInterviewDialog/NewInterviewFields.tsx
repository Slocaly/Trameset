import { DeckControl } from './DeckControl.tsx'
import { FormField } from '#src/routes/-components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function NewInterviewFields(): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <>
      <FormField label={t('new.interviewee')} name="intervieweeName">
        <Input />
      </FormField>
      <FormField label={t('new.deck')} name="deckId">
        <DeckControl />
      </FormField>
      <FormField label={t('new.date')} name="date">
        <Input type="date" />
      </FormField>
    </>
  )
}

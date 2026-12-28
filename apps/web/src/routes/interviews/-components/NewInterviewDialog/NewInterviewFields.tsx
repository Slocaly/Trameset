import { DeckField } from './DeckField.tsx'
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
      <DeckField />
      <FormField label={t('new.date')} name="date">
        <Input type="date" />
      </FormField>
    </>
  )
}

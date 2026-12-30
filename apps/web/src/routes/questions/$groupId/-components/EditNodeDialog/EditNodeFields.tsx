import { ExpectedAnswerControl } from './ExpectedAnswerControl.tsx'
import { FormField } from '#src/routes/-components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import { MustAskControl } from './MustAskControl.tsx'
import { useTranslation } from 'react-i18next'

export function EditNodeFields({ isGroup }: { readonly isGroup: boolean }): JSX.Element {
  const { t } = useTranslation('questions')
  const questionFields = (
    <>
      <FormField label={t('edit.expectedAnswer')} name="expectedAnswer">
        <ExpectedAnswerControl />
      </FormField>
      <FormField label={t('edit.mustAsk')} name="mustAsk">
        <MustAskControl />
      </FormField>
    </>
  )

  return (
    <>
      <FormField label={isGroup ? t('question.groupName') : t('question.text')} name="nodeText">
        <Input />
      </FormField>
      {!isGroup && questionFields}
    </>
  )
}

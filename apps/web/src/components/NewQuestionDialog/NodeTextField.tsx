import { FormField } from '#src/components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import type { NewQuestionValues } from './NewQuestionForm.schema.ts'
import { useTranslation } from 'react-i18next'
import { useWatch } from 'react-hook-form'

export function NodeTextField(): JSX.Element {
  const { t } = useTranslation('questions')
  const kind = useWatch<NewQuestionValues, 'kind'>({ name: 'kind' })

  return (
    <FormField
      label={kind === 'group' ? t('question.groupName') : t('question.text')}
      name="questionText"
    >
      <Input />
    </FormField>
  )
}

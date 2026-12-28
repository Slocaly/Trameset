import { FormField } from '#src/routes/questions/-components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import type { NewNodeValues } from './NewNodeForm.schema.ts'
import { useTranslation } from 'react-i18next'
import { useWatch } from 'react-hook-form'

export function NodeTextField(): JSX.Element {
  const { t } = useTranslation('questions')
  const kind = useWatch<NewNodeValues, 'kind'>({ name: 'kind' })

  return (
    <FormField
      label={kind === 'group' ? t('question.groupName') : t('question.text')}
      name="nodeText"
    >
      <Input />
    </FormField>
  )
}

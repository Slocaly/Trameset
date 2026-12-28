import { FormField } from '#src/routes/questions/-components/FormField/FormField.tsx'
import type { JSX } from 'react'
import { NodeKindControl } from './NodeKindControl.tsx'
import { useTranslation } from 'react-i18next'

export function NodeKindField(): JSX.Element {
  const { t } = useTranslation('questions')

  return (
    <FormField label={t('question.kind')} name="kind">
      <NodeKindControl />
    </FormField>
  )
}

import type { JSX } from 'react'
import type { NewQuestionValues } from './NewQuestionForm.schema.ts'
import { SegmentedControl } from '@trameset/canut/segmented-control'
import { SegmentedControlItem } from '@trameset/canut/segmented-control-item'
import { useController } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

function isNodeKind(value: string): value is NewQuestionValues['kind'] {
  return value === 'question' || value === 'group'
}

export function NodeKindField(): JSX.Element {
  const { t } = useTranslation('questions')
  const { field } = useController<NewQuestionValues, 'kind'>({ name: 'kind' })

  const changeKind = (value: string): void => {
    if (isNodeKind(value)) {
      field.onChange(value)
    }
  }

  return (
    <SegmentedControl
      aria-label={t('question.kind')}
      onValueChange={changeKind}
      value={field.value}
    >
      <SegmentedControlItem value="question">{t('question.kindQuestion')}</SegmentedControlItem>
      <SegmentedControlItem value="group">{t('question.kindGroup')}</SegmentedControlItem>
    </SegmentedControl>
  )
}

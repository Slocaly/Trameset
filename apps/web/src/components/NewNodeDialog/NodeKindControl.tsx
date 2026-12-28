import type { JSX } from 'react'
import type { NewNodeValues } from './NewNodeForm.schema.ts'
import { SegmentedControl } from '@trameset/canut/segmented-control'
import { SegmentedControlItem } from '@trameset/canut/segmented-control-item'
import { useTranslation } from 'react-i18next'

interface NodeKindControlProps {
  readonly onChange?: ((kind: NewNodeValues['kind']) => void) | undefined
  readonly value?: NewNodeValues['kind'] | undefined
}

function isNodeKind(value: string): value is NewNodeValues['kind'] {
  return value === 'question' || value === 'group'
}

export function NodeKindControl({ onChange, value }: NodeKindControlProps): JSX.Element {
  const { t } = useTranslation('questions')

  const changeKind = (chosen: string): void => {
    if (isNodeKind(chosen)) {
      onChange?.(chosen)
    }
  }

  return (
    <SegmentedControl aria-label={t('question.kind')} onValueChange={changeKind} value={value}>
      <SegmentedControlItem value="question">{t('question.kindQuestion')}</SegmentedControlItem>
      <SegmentedControlItem value="group">{t('question.kindGroup')}</SegmentedControlItem>
    </SegmentedControl>
  )
}

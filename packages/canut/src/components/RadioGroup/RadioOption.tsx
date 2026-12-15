import { radioIndicatorStyles, radioStyles } from './RadioOption.styles.ts'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import type { ReactElement } from 'react'
import { choiceLabelStyles } from '#internal/ChoiceLabel.styles.ts'

export interface RadioOptionProps {
  readonly disabled?: boolean | undefined
  readonly label: string
  readonly value: string
}

export function RadioOption({ disabled, label, value }: RadioOptionProps): ReactElement {
  return (
    <label className={choiceLabelStyles}>
      <BaseRadio.Root className={radioStyles} disabled={disabled} value={value}>
        <BaseRadio.Indicator className={radioIndicatorStyles} />
      </BaseRadio.Root>
      {label}
    </label>
  )
}

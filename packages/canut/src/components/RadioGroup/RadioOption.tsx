import { radioIndicatorStyles, radioOptionStyles, radioStyles } from './RadioOption.styles.ts'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import type { ReactElement } from 'react'

export interface RadioOptionProps {
  readonly children: string
  readonly disabled?: boolean | undefined
  readonly value: string
}

export function RadioOption({ children, disabled, value }: RadioOptionProps): ReactElement {
  return (
    <label className={radioOptionStyles}>
      <BaseRadio.Root className={radioStyles} disabled={disabled} value={value}>
        <BaseRadio.Indicator className={radioIndicatorStyles} />
      </BaseRadio.Root>
      {children}
    </label>
  )
}

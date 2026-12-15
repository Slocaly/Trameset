import {
  selectOptionIndicatorStyles,
  selectOptionStyles,
  selectOptionTextStyles,
} from './select-option.styles.ts'
import { Select as BaseSelect } from '@base-ui/react/select'
import { CheckIcon } from './check-icon.tsx'
import type { ReactElement } from 'react'

export interface SelectOptionProps {
  readonly disabled?: boolean | undefined
  readonly label: string
  readonly value: string
}

export function SelectOption({ disabled, label, value }: SelectOptionProps): ReactElement {
  return (
    <BaseSelect.Item className={selectOptionStyles} disabled={disabled} label={label} value={value}>
      <BaseSelect.ItemIndicator className={selectOptionIndicatorStyles}>
        <CheckIcon />
      </BaseSelect.ItemIndicator>
      <BaseSelect.ItemText className={selectOptionTextStyles}>{label}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}

import {
  selectOptionIndicatorStyles,
  selectOptionStyles,
  selectOptionTextStyles,
} from './SelectOption.styles.ts'
import { Select as BaseSelect } from '@base-ui/react/select'
import type { ReactElement } from 'react'
import { SelectCheckIcon } from './SelectCheckIcon.tsx'

export interface SelectOptionProps {
  readonly disabled?: boolean | undefined
  readonly label: string
  readonly value: string
}

export function SelectOption({ disabled, label, value }: SelectOptionProps): ReactElement {
  return (
    <BaseSelect.Item className={selectOptionStyles} disabled={disabled} label={label} value={value}>
      <BaseSelect.ItemIndicator className={selectOptionIndicatorStyles}>
        <SelectCheckIcon />
      </BaseSelect.ItemIndicator>
      <BaseSelect.ItemText className={selectOptionTextStyles}>{label}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}

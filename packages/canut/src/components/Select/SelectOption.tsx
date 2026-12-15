import {
  selectOptionIndicatorStyles,
  selectOptionStyles,
  selectOptionTextStyles,
} from './SelectOption.styles.ts'
import { Select as BaseSelect } from '@base-ui/react/select'
import type { ReactElement } from 'react'
import { SelectCheckIcon } from './SelectCheckIcon.tsx'

export interface SelectOptionProps {
  readonly children: string
  readonly disabled?: boolean | undefined
  readonly value: string
}

export function SelectOption({ children, disabled, value }: SelectOptionProps): ReactElement {
  return (
    <BaseSelect.Item
      className={selectOptionStyles}
      disabled={disabled}
      label={children}
      value={value}
    >
      <BaseSelect.ItemIndicator className={selectOptionIndicatorStyles}>
        <SelectCheckIcon />
      </BaseSelect.ItemIndicator>
      <BaseSelect.ItemText className={selectOptionTextStyles}>{children}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}

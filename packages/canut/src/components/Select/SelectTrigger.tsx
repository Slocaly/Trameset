import { Select as BaseSelect } from '@base-ui/react/select'
import type { ReactElement } from 'react'
import { SelectChevronIcon } from './SelectChevronIcon.tsx'
import { selectTriggerStyles } from './SelectTrigger.styles.ts'

interface SelectTriggerProps {
  readonly 'aria-label': string
  readonly placeholder?: string | undefined
}

export function SelectTrigger({
  'aria-label': ariaLabel,
  placeholder,
}: SelectTriggerProps): ReactElement {
  return (
    <BaseSelect.Trigger aria-label={ariaLabel} className={selectTriggerStyles}>
      <BaseSelect.Value placeholder={placeholder} />
      <BaseSelect.Icon>
        <SelectChevronIcon />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

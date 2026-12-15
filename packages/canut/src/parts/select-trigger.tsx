import { Select as BaseSelect } from '@base-ui/react/select'
import { ChevronIcon } from './chevron-icon.tsx'
import type { ReactElement } from 'react'
import { selectTriggerStyles } from './select-trigger.styles.ts'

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
        <ChevronIcon />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

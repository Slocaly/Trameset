import { Select as BaseSelect } from '@base-ui/react/select'
import type { ReactElement } from 'react'
import { SelectOption } from './parts/select-option.tsx'
import type { SelectOptionProps } from './parts/select-option.tsx'
import { SelectPopup } from './parts/select-popup.tsx'
import { SelectTrigger } from './parts/select-trigger.tsx'
import { useCallback } from 'react'

export interface SelectProps {
  readonly 'aria-label': string
  readonly defaultValue?: string | undefined
  readonly disabled?: boolean | undefined
  readonly name?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly options: readonly SelectOptionProps[]
  readonly placeholder?: string | undefined
  readonly readOnly?: boolean | undefined
  readonly required?: boolean | undefined
  readonly value?: string | undefined
}

export function Select({
  'aria-label': ariaLabel,
  onValueChange,
  options,
  placeholder,
  ...props
}: SelectProps): ReactElement {
  const handleValueChange = useCallback(
    (next: string | null) => {
      if (next !== null) {
        onValueChange?.(next)
      }
    },
    [onValueChange],
  )

  return (
    <BaseSelect.Root {...props} items={options} onValueChange={handleValueChange}>
      <SelectTrigger aria-label={ariaLabel} placeholder={placeholder} />
      <SelectPopup>
        {options.map((option) => (
          <SelectOption key={option.value} {...option} />
        ))}
      </SelectPopup>
    </BaseSelect.Root>
  )
}

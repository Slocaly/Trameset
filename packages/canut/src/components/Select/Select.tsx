import type { ReactElement, ReactNode } from 'react'
import { Select as BaseSelect } from '@base-ui/react/select'
import { SelectPopup } from './SelectPopup.tsx'
import { SelectTrigger } from './SelectTrigger.tsx'
import { collectSelectItems } from './Select.items.ts'
import { useCallback } from 'react'

export interface SelectProps {
  readonly 'aria-label': string
  readonly children: ReactNode
  readonly defaultValue?: string | undefined
  readonly disabled?: boolean | undefined
  readonly name?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly placeholder?: string | undefined
  readonly readOnly?: boolean | undefined
  readonly required?: boolean | undefined
  readonly value?: string | undefined
}

export function Select({
  'aria-label': ariaLabel,
  children,
  onValueChange,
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
    <BaseSelect.Root
      {...props}
      items={collectSelectItems(children)}
      onValueChange={handleValueChange}
    >
      <SelectTrigger aria-label={ariaLabel} placeholder={placeholder} />
      <SelectPopup>{children}</SelectPopup>
    </BaseSelect.Root>
  )
}

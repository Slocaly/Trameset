import type { ReactElement, ReactNode } from 'react'
import { useCallback, useMemo, useState } from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { scaleStyles } from './Scale.styles.ts'

export interface ScaleProps {
  readonly 'aria-label': string
  readonly children: ReactNode
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly value?: string | undefined
}

export function Scale({
  'aria-label': ariaLabel,
  children,
  defaultValue = '',
  onValueChange,
  value,
}: ScaleProps): ReactElement {
  const [ownValue, setOwnValue] = useState(defaultValue)
  const current = value ?? ownValue
  const values = useMemo(() => (current === '' ? [] : [current]), [current])
  const changeValue = useCallback(
    ([chosen = '']: readonly string[]): void => {
      setOwnValue(chosen)
      onValueChange?.(chosen)
    },
    [onValueChange],
  )

  return (
    <BaseToggleGroup
      aria-label={ariaLabel}
      className={scaleStyles}
      onValueChange={changeValue}
      orientation="vertical"
      value={values}
    >
      {children}
    </BaseToggleGroup>
  )
}

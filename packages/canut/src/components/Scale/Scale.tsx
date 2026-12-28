import type { ReactElement, ReactNode } from 'react'
import { useCallback, useMemo } from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { scaleStyles } from './Scale.styles.ts'

export interface ScaleProps {
  readonly 'aria-label': string
  readonly children: ReactNode
  readonly onValueChange: (value: string) => void
  readonly value: string
}

export function Scale({
  'aria-label': ariaLabel,
  children,
  onValueChange,
  value,
}: ScaleProps): ReactElement {
  const values = useMemo(() => (value === '' ? [] : [value]), [value])
  const changeValue = useCallback(
    ([chosen = '']: readonly string[]): void => {
      onValueChange(chosen)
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

import type { ReactElement, ReactNode } from 'react'
import { useCallback, useMemo, useState } from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { segmentedControlStyles } from './SegmentedControl.styles.ts'

export interface SegmentedControlProps {
  readonly 'aria-label': string
  readonly children: ReactNode
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly value?: string | undefined
}

export function SegmentedControl({
  'aria-label': ariaLabel,
  children,
  defaultValue,
  onValueChange,
  value,
}: SegmentedControlProps): ReactElement {
  const [ownValue, setOwnValue] = useState(defaultValue)
  const current = value ?? ownValue
  const values = useMemo(() => (current === undefined ? [] : [current]), [current])
  const changeValue = useCallback(
    (chosenValues: readonly string[]): void => {
      const [chosen] = chosenValues

      if (chosen !== undefined) {
        setOwnValue(chosen)
        onValueChange?.(chosen)
      }
    },
    [onValueChange],
  )

  return (
    <BaseToggleGroup
      aria-label={ariaLabel}
      className={segmentedControlStyles}
      onValueChange={changeValue}
      value={values}
    >
      {children}
    </BaseToggleGroup>
  )
}

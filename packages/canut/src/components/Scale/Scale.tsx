import type { ReactElement, ReactNode } from 'react'
import { useCallback, useMemo } from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import type { VariantProps } from 'class-variance-authority'
import { scaleStyles } from './Scale.styles.ts'

export interface ScaleProps {
  readonly 'aria-label': string
  readonly children: ReactNode
  readonly onValueChange: (value: string) => void
  readonly value: string
  readonly variant?: VariantProps<typeof scaleStyles>['variant']
}

export function Scale({
  'aria-label': ariaLabel,
  children,
  onValueChange,
  value,
  variant,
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
      className={scaleStyles({ variant })}
      onValueChange={changeValue}
      orientation={variant ?? 'vertical'}
      value={values}
    >
      {children}
    </BaseToggleGroup>
  )
}

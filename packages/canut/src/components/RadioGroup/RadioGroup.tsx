import type { ReactElement, ReactNode } from 'react'
import { radioGroupLegendStyles, radioGroupStyles } from './RadioGroup.styles.ts'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { useId } from 'react'

export type RadioGroupProps = Omit<
  BaseRadioGroup.Props,
  | 'aria-labelledby'
  | 'className'
  | 'defaultValue'
  | 'form'
  | 'onValueChange'
  | 'render'
  | 'style'
  | 'value'
> & {
  readonly children: ReactNode
  readonly defaultValue?: string | undefined
  readonly legend: string
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly value?: string | undefined
}

export function RadioGroup({ children, legend, ...props }: RadioGroupProps): ReactElement {
  const legendId = useId()

  return (
    <BaseRadioGroup {...props} aria-labelledby={legendId} className={radioGroupStyles}>
      <span className={radioGroupLegendStyles} id={legendId}>
        {legend}
      </span>
      {children}
    </BaseRadioGroup>
  )
}

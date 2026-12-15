import { radioGroupLegendStyles, radioGroupStyles } from './radio-group.styles.ts'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { RadioOption } from './parts/radio-option.tsx'
import type { RadioOptionProps } from './parts/radio-option.tsx'
import type { ReactElement } from 'react'
import { useId } from 'react'

export type RadioGroupProps = Omit<
  BaseRadioGroup.Props,
  | 'aria-labelledby'
  | 'children'
  | 'className'
  | 'defaultValue'
  | 'onValueChange'
  | 'render'
  | 'style'
  | 'value'
> & {
  readonly defaultValue?: string | undefined
  readonly legend: string
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly options: readonly RadioOptionProps[]
  readonly value?: string | undefined
}

export function RadioGroup({ legend, options, ...props }: RadioGroupProps): ReactElement {
  const legendId = useId()

  return (
    <BaseRadioGroup {...props} aria-labelledby={legendId} className={radioGroupStyles}>
      <span className={radioGroupLegendStyles} id={legendId}>
        {legend}
      </span>
      {options.map((option) => (
        <RadioOption key={option.value} {...option} />
      ))}
    </BaseRadioGroup>
  )
}

import { switchLabelStyles, switchStyles, switchThumbStyles } from './Switch.styles.ts'
import { Switch as BaseSwitch } from '@base-ui/react/switch'
import type { ReactElement } from 'react'

export type SwitchProps = Omit<
  BaseSwitch.Root.Props,
  | 'aria-label'
  | 'aria-labelledby'
  | 'children'
  | 'className'
  | 'form'
  | 'nativeButton'
  | 'render'
  | 'style'
  | 'uncheckedValue'
> &
  (
    | { readonly 'aria-label'?: never; readonly label: string }
    | { readonly 'aria-label': string; readonly label?: never }
  )

export function Switch({ label, ...props }: SwitchProps): ReactElement {
  const control = (
    <BaseSwitch.Root {...props} className={switchStyles}>
      <BaseSwitch.Thumb className={switchThumbStyles} />
    </BaseSwitch.Root>
  )

  if (label === undefined) {
    return control
  }

  return (
    <label className={switchLabelStyles}>
      {control}
      {label}
    </label>
  )
}

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxIcon } from './parts/checkbox-icon.tsx'
import type { ReactElement } from 'react'
import { checkboxStyles } from './checkbox.styles.ts'

export type CheckboxProps = Omit<
  BaseCheckbox.Root.Props,
  'children' | 'className' | 'render' | 'style'
>

export function Checkbox(props: CheckboxProps): ReactElement {
  return (
    <BaseCheckbox.Root {...props} className={checkboxStyles.root}>
      <BaseCheckbox.Indicator className={checkboxStyles.indicator}>
        <CheckboxIcon />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  )
}

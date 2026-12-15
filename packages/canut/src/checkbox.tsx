import { checkboxIndicatorStyles, checkboxStyles } from './checkbox.styles.ts'
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxIcon } from './parts/checkbox-icon.tsx'
import type { ReactElement } from 'react'

export type CheckboxProps = Omit<
  BaseCheckbox.Root.Props,
  'children' | 'className' | 'render' | 'style'
>

export function Checkbox(props: CheckboxProps): ReactElement {
  return (
    <BaseCheckbox.Root {...props} className={checkboxStyles}>
      <BaseCheckbox.Indicator className={checkboxIndicatorStyles}>
        <CheckboxIcon />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  )
}

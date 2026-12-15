import { checkboxIndicatorStyles, checkboxStyles } from './checkbox-control.styles.ts'
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxIcon } from './checkbox-icon.tsx'
import type { ReactElement } from 'react'

export type CheckboxControlProps = Omit<
  BaseCheckbox.Root.Props,
  'children' | 'className' | 'render' | 'style'
>

export function CheckboxControl(props: CheckboxControlProps): ReactElement {
  return (
    <BaseCheckbox.Root {...props} className={checkboxStyles}>
      <BaseCheckbox.Indicator className={checkboxIndicatorStyles}>
        <CheckboxIcon />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  )
}

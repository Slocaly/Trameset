import { checkboxIndicatorStyles, checkboxStyles } from './CheckboxControl.styles.ts'
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxIcon } from './CheckboxIcon.tsx'
import type { ReactElement } from 'react'

export type CheckboxControlProps = Omit<
  BaseCheckbox.Root.Props,
  'children' | 'className' | 'form' | 'nativeButton' | 'render' | 'style' | 'uncheckedValue'
>

export function CheckboxControl(props: CheckboxControlProps): ReactElement {
  return (
    <BaseCheckbox.Root {...props} className={checkboxStyles}>
      <BaseCheckbox.Indicator className={checkboxIndicatorStyles} keepMounted>
        <CheckboxIcon />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  )
}

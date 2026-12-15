import { CheckboxControl } from './CheckboxControl.tsx'
import type { CheckboxControlProps } from './CheckboxControl.tsx'
import type { ReactElement } from 'react'
import { choiceLabelStyles } from '#internal/ChoiceLabel.styles.ts'

export type CheckboxProps = Omit<CheckboxControlProps, 'aria-label' | 'aria-labelledby'> &
  (
    | { readonly 'aria-label'?: never; readonly label: string }
    | { readonly 'aria-label': string; readonly label?: never }
  )

export function Checkbox({ label, ...props }: CheckboxProps): ReactElement {
  if (label === undefined) {
    return <CheckboxControl {...props} />
  }

  return (
    <label className={choiceLabelStyles}>
      <CheckboxControl {...props} />
      {label}
    </label>
  )
}

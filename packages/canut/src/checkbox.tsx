import { CheckboxControl } from './parts/checkbox-control.tsx'
import type { CheckboxControlProps } from './parts/checkbox-control.tsx'
import type { ReactElement } from 'react'
import { choiceLabelStyles } from './parts/choice-label.styles.ts'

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

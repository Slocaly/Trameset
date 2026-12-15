import type { ReactElement, ReactNode } from 'react'
import {
  fieldDescriptionStyles,
  fieldErrorStyles,
  fieldLabelStyles,
  fieldStyles,
} from './field.styles.ts'
import { Field as BaseField } from '@base-ui/react/field'

export type FieldProps = Omit<
  BaseField.Root.Props,
  'children' | 'className' | 'render' | 'style'
> & {
  readonly children: ReactNode
  readonly description?: string | undefined
  readonly error?: string | undefined
  readonly label: string
}

export function Field({
  children,
  description,
  error,
  invalid,
  label,
  ...props
}: FieldProps): ReactElement {
  return (
    <BaseField.Root {...props} className={fieldStyles} invalid={invalid ?? error !== undefined}>
      <BaseField.Label className={fieldLabelStyles}>{label}</BaseField.Label>
      {children}
      {description !== undefined && (
        <BaseField.Description className={fieldDescriptionStyles}>
          {description}
        </BaseField.Description>
      )}
      {error !== undefined && (
        <BaseField.Error className={fieldErrorStyles} match>
          {error}
        </BaseField.Error>
      )}
    </BaseField.Root>
  )
}

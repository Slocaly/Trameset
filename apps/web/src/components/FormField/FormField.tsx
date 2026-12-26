import type { JSX, ReactElement } from 'react'
import { cloneElement, useId } from 'react'
import type { ControllerRenderProps } from 'react-hook-form'
import { useController } from 'react-hook-form'

interface FieldControlProps extends Partial<ControllerRenderProps> {
  readonly 'aria-describedby'?: string | undefined
  readonly 'aria-invalid'?: boolean | undefined
  readonly id: string
}

interface FormFieldProps {
  readonly children: ReactElement<FieldControlProps>
  readonly label: string
  readonly name: string
}

export function FormField({ children, label, name }: FormFieldProps): JSX.Element {
  const { field, fieldState } = useController({ name })
  const id = useId()
  const errorId = `${id}-error`
  const error = fieldState.error?.message
  const invalid = error !== undefined

  const control = cloneElement(children, {
    ...field,
    'aria-describedby': invalid ? errorId : undefined,
    'aria-invalid': invalid ? true : undefined,
    id,
  })

  const errorMessage = invalid ? (
    <p className="text-sm text-danger" id={errorId} role="alert">
      {error}
    </p>
  ) : undefined

  return (
    <div className="grid gap-1.5">
      <label className="text-sm font-medium text-fg" htmlFor={id}>
        {label}
      </label>
      {control}
      {errorMessage}
    </div>
  )
}

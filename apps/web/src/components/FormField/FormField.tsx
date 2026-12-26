import type { JSX, ReactElement } from 'react'
import { cloneElement, useId } from 'react'
import { useFormContext, useFormState } from 'react-hook-form'
import type { UseFormRegisterReturn } from 'react-hook-form'

interface FieldControlProps extends Partial<UseFormRegisterReturn> {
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
  const { control, register } = useFormContext()
  const { errors } = useFormState({ control })
  const id = useId()
  const errorId = `${id}-error`
  const message = errors[name]?.message
  const error = typeof message === 'string' ? message : undefined
  const invalid = error !== undefined

  const field = cloneElement(children, {
    ...register(name),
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
      {field}
      {errorMessage}
    </div>
  )
}

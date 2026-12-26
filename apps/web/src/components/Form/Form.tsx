import type { FieldValues, SubmitHandler, UseFormReturn } from 'react-hook-form'
import type { JSX, ReactNode, SubmitEvent } from 'react'
import { FormProvider } from 'react-hook-form'

interface FormProps<Values extends FieldValues> {
  readonly children: ReactNode
  readonly form: UseFormReturn<Values>
  readonly onSubmit: SubmitHandler<Values>
}

export function Form<Values extends FieldValues>({
  children,
  form,
  onSubmit,
}: FormProps<Values>): JSX.Element {
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    void form.handleSubmit(onSubmit)(event)
  }

  return (
    <FormProvider {...form}>
      <form className="grid gap-4" noValidate onSubmit={submit}>
        {children}
      </form>
    </FormProvider>
  )
}

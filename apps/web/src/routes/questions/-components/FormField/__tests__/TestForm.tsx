import type { JSX, ReactNode } from 'react'
import type { FieldValues } from 'react-hook-form'
import { Form } from '#src/routes/questions/-components/Form/Form.tsx'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

interface TestFormProps {
  readonly children: ReactNode
  readonly defaultValues: FieldValues
  readonly onValid: (values: FieldValues) => void
  readonly schema: z.ZodObject
}

export function TestForm({ children, defaultValues, onValid, schema }: TestFormProps): JSX.Element {
  const form = useForm({ defaultValues, resolver: zodResolver(schema) })

  return (
    <Form form={form} onSubmit={onValid}>
      {children}
      <button type="submit">Save</button>
    </Form>
  )
}

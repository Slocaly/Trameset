import { Button } from '@trameset/canut/button'
import { Form } from '#src/routes/-components/Form/Form.tsx'
import type { JSX } from 'react'
import { NewInterviewFields } from './NewInterviewFields.tsx'
import type { NewInterviewValues } from './NewInterviewForm.schema.ts'
import { createNewInterviewSchema } from './NewInterviewForm.schema.ts'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'

interface NewInterviewFormProps {
  readonly onCreated: () => void
}

export function NewInterviewForm({ onCreated }: NewInterviewFormProps): JSX.Element {
  const { t } = useTranslation('interviews')

  const schema = createNewInterviewSchema(t)

  const form = useForm({
    defaultValues: { date: '', deckId: '', intervieweeName: '' },
    resolver: zodResolver(schema),
  })

  const createInterview = (values: NewInterviewValues): void => {
    interviewCollection.insert({ createdAt: Date.now(), id: crypto.randomUUID(), ...values })
    onCreated()
  }

  return (
    <Form form={form} onSubmit={createInterview}>
      <NewInterviewFields />
      <Button type="submit">{t('new.submit')}</Button>
    </Form>
  )
}

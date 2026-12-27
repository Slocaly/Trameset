import { Button } from '@trameset/canut/button'
import { Form } from '#src/components/Form/Form.tsx'
import { FormField } from '#src/components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import type { NewQuestionValues } from './NewQuestionForm.schema.ts'
import { createNewQuestionSchema } from './NewQuestionForm.schema.ts'
import { questionCollection } from '#src/db/question.collection.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'

interface NewQuestionFormProps {
  readonly groupId: string
  readonly onCreated: () => void
  readonly parentId: string | undefined
}

export function NewQuestionForm({
  groupId,
  onCreated,
  parentId,
}: NewQuestionFormProps): JSX.Element {
  const { t } = useTranslation('questions')

  const schema = createNewQuestionSchema(t)

  const form = useForm({ defaultValues: { questionText: '' }, resolver: zodResolver(schema) })

  const createQuestion = ({ questionText }: NewQuestionValues): void => {
    questionCollection.insert({
      createdAt: Date.now(),
      groupId,
      id: crypto.randomUUID(),
      parentId,
      text: questionText,
    })
    onCreated()
  }

  return (
    <Form form={form} onSubmit={createQuestion}>
      <FormField label={t('question.text')} name="questionText">
        <Input />
      </FormField>
      <Button type="submit">{t('question.submit')}</Button>
    </Form>
  )
}

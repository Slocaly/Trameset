import { Button } from '@trameset/canut/button'
import { Form } from '#src/components/Form/Form.tsx'
import { FormField } from '#src/components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import type { NewQuestion } from './add-question.ts'
import type { NewQuestionValues } from './NewQuestionForm.schema.ts'
import { addQuestion } from './add-question.ts'
import { createNewQuestionSchema } from './NewQuestionForm.schema.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'

type NewQuestionFormProps = Omit<NewQuestion, 'text'> & { readonly onCreated: () => void }

export function NewQuestionForm({
  groupId,
  onCreated,
  origin,
  parentId,
  position,
  side,
}: NewQuestionFormProps): JSX.Element {
  const { t } = useTranslation('questions')

  const form = useForm({
    defaultValues: { questionText: '' },
    resolver: zodResolver(createNewQuestionSchema(t)),
  })

  const createQuestion = ({ questionText }: NewQuestionValues): void => {
    addQuestion({ groupId, origin, parentId, position, side, text: questionText })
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

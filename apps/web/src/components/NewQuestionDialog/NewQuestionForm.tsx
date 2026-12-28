import { Button } from '@trameset/canut/button'
import { Form } from '#src/components/Form/Form.tsx'
import type { JSX } from 'react'
import type { NewQuestion } from './add-question.ts'
import type { NewQuestionValues } from './NewQuestionForm.schema.ts'
import { NodeKindField } from './NodeKindField.tsx'
import { NodeTextField } from './NodeTextField.tsx'
import { addQuestion } from './add-question.ts'
import { createNewQuestionSchema } from './NewQuestionForm.schema.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'

type NewQuestionFormProps = Omit<NewQuestion, 'kind' | 'text'> & { readonly onCreated: () => void }

export function NewQuestionForm({
  groupId,
  onCreated,
  parentId,
  position,
}: NewQuestionFormProps): JSX.Element {
  const { t } = useTranslation('questions')

  const form = useForm({
    defaultValues: { kind: 'question' as const, questionText: '' },
    resolver: zodResolver(createNewQuestionSchema(t)),
  })

  const createQuestion = ({ kind, questionText }: NewQuestionValues): void => {
    addQuestion({ groupId, kind, parentId, position, text: questionText })
    onCreated()
  }

  return (
    <Form form={form} onSubmit={createQuestion}>
      <NodeKindField />
      <NodeTextField />
      <Button type="submit">{t('question.submit')}</Button>
    </Form>
  )
}

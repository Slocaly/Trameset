import { Button } from '@trameset/canut/button'
import { Form } from '#src/routes/questions/-components/Form/Form.tsx'
import { FormField } from '#src/routes/questions/-components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import type { NewGroupValues } from './NewGroupForm.schema.ts'
import { createNewGroupSchema } from './NewGroupForm.schema.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'

interface NewGroupFormProps {
  readonly onCreated: () => void
}

export function NewGroupForm({ onCreated }: NewGroupFormProps): JSX.Element {
  const { t } = useTranslation('questions')

  const schema = createNewGroupSchema(t)

  const form = useForm({ defaultValues: { groupName: '' }, resolver: zodResolver(schema) })

  const createQuestionGroup = ({ groupName }: NewGroupValues): void => {
    questionGroupCollection.insert({
      createdAt: Date.now(),
      id: crypto.randomUUID(),
      name: groupName,
    })
    onCreated()
  }

  return (
    <Form form={form} onSubmit={createQuestionGroup}>
      <FormField label={t('new.name')} name="groupName">
        <Input />
      </FormField>
      <Button type="submit">{t('new.submit')}</Button>
    </Form>
  )
}

import { Button } from '@trameset/canut/button'
import { Form } from '#src/components/Form/Form.tsx'
import { FormField } from '#src/components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import { questionGroupCollection } from '#src/db/question-group.collection.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

interface NewGroupFormProps {
  readonly onCreated: () => void
}

const minimumNameLength = 1

export function NewGroupForm({ onCreated }: NewGroupFormProps): JSX.Element {
  const { t: translate } = useTranslation('questions')

  const schema = z.object({
    groupName: z.string().trim().min(minimumNameLength, translate('new.nameRequired')),
  })

  const form = useForm({ defaultValues: { groupName: '' }, resolver: zodResolver(schema) })

  const createQuestionGroup = ({ groupName }: z.infer<typeof schema>): void => {
    questionGroupCollection.insert({
      createdAt: Date.now(),
      id: crypto.randomUUID(),
      name: groupName,
    })
    onCreated()
  }

  return (
    <Form form={form} onSubmit={createQuestionGroup}>
      <FormField label={translate('new.name')} name="groupName">
        <Input />
      </FormField>
      <Button type="submit">{translate('new.submit')}</Button>
    </Form>
  )
}

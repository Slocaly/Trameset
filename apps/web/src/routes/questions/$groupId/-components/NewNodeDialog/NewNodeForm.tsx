import { Button } from '@trameset/canut/button'
import { Form } from '#src/routes/questions/-components/Form/Form.tsx'
import type { JSX } from 'react'
import type { NewNode } from './add-node.ts'
import type { NewNodeValues } from './NewNodeForm.schema.ts'
import { NodeKindField } from './NodeKindField.tsx'
import { NodeTextField } from './NodeTextField.tsx'
import { addNode } from './add-node.ts'
import { createNewNodeSchema } from './NewNodeForm.schema.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'

type NewNodeFormProps = Omit<NewNode, 'kind' | 'text'> & { readonly onCreated: () => void }

export function NewNodeForm({
  groupId,
  onCreated,
  parentId,
  position,
}: NewNodeFormProps): JSX.Element {
  const { t } = useTranslation('questions')

  const form = useForm({
    defaultValues: { kind: 'question' as const, nodeText: '' },
    resolver: zodResolver(createNewNodeSchema(t)),
  })

  const createQuestion = ({ kind, nodeText }: NewNodeValues): void => {
    addNode({ groupId, kind, parentId, position, text: nodeText })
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

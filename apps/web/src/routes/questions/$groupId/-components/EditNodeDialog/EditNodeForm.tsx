import { Button } from '@trameset/canut/button'
import { EditNodeFields } from './EditNodeFields.tsx'
import type { EditNodeValues } from './EditNodeForm.schema.ts'
import { Form } from '#src/routes/-components/Form/Form.tsx'
import type { JSX } from 'react'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { createEditNodeSchema } from './EditNodeForm.schema.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'

interface EditNodeFormProps {
  readonly node: NodeRecord
  readonly onSaved: () => void
}

export function EditNodeForm({ node, onSaved }: EditNodeFormProps): JSX.Element {
  const { t } = useTranslation('questions')

  const form = useForm({
    defaultValues: {
      expectedAnswer: node.expectedAnswer ?? '',
      mustAsk: node.mustAsk === true,
      nodeText: node.text,
    },
    resolver: zodResolver(createEditNodeSchema(t)),
  })

  const save = ({ expectedAnswer, mustAsk, nodeText }: EditNodeValues): void => {
    nodeCollection.update(node.id, (draft) => {
      Object.assign(draft, {
        expectedAnswer: expectedAnswer || undefined,
        mustAsk: mustAsk || undefined,
        text: nodeText,
      })
    })
    onSaved()
  }

  return (
    <Form form={form} onSubmit={save}>
      <EditNodeFields isGroup={node.kind === 'group'} />
      <Button type="submit">{t('edit.submit')}</Button>
    </Form>
  )
}

import { eq, useLiveQuery } from '@tanstack/react-db'
import { Collapsible } from '@trameset/canut/collapsible'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function ExpectedAnswer({ nodeId }: { readonly nodeId: string }): JSX.Element | undefined {
  const { t } = useTranslation('interviews')
  const [open, setOpen] = useState(false)
  const { data: node, isLoading } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .where(({ node: row }) => eq(row.id, nodeId))
      .findOne(),
  )

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  if (node?.expectedAnswer === undefined) {
    return undefined
  }

  return (
    <Collapsible label={t('page.question.expectedAnswer')} onOpenChange={setOpen} open={open}>
      {node.expectedAnswer}
    </Collapsible>
  )
}

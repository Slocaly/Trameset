import { eq, useLiveQuery } from '@tanstack/react-db'
import { Button } from '@trameset/canut/button'
import { Download } from 'lucide-react'
import type { JSX } from 'react'
import type { QuestionGroup } from '#src/routes/questions/-db/question-group.collection.ts'
import { downloadDeck } from './download-deck.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface ExportDeckButtonProps {
  readonly group: QuestionGroup
}

export function ExportDeckButton({ group }: ExportDeckButtonProps): JSX.Element {
  const { t } = useTranslation('questions')
  const { data: nodes, isLoading } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .where(({ node }) => eq(node.groupId, group.id))
      .orderBy(({ node }) => node.createdAt, 'asc'),
  )

  function exportDeck(): void {
    downloadDeck(group, nodes)
  }

  return (
    <Button disabled={isLoading} onClick={exportDeck} variant="secondary">
      <Download aria-hidden="true" size={16} />
      {t('group.export')}
    </Button>
  )
}

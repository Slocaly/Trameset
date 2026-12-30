import { Breadcrumb } from '@trameset/canut/breadcrumb'
import { BreadcrumbItem } from '@trameset/canut/breadcrumb-item'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { useTranslation } from 'react-i18next'

interface NodeBreadcrumbProps {
  readonly deck: MindmapGroup
  readonly interviewId: string
  readonly path: readonly NodeRecord[]
}

export function NodeBreadcrumb({ deck, interviewId, path }: NodeBreadcrumbProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const levels = [{ id: undefined, text: deck.name }, ...path]
  const [current] = levels.toReversed()

  return (
    <Breadcrumb aria-label={t('page.list.path')}>
      {levels.map(({ id, text }) => (
        <BreadcrumbItem
          aria-current={id === current?.id ? 'page' : undefined}
          as={
            <Link
              activeOptions={{ exact: true }}
              params={{ interviewId }}
              search={{ node: id, view: 'list' }}
              to="/interviews/$interviewId"
            />
          }
          key={id ?? deck.id}
        >
          {text}
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  )
}

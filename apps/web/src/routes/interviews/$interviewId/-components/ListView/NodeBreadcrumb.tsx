import { Breadcrumb } from '@trameset/canut/breadcrumb'
import { BreadcrumbItem } from '@trameset/canut/breadcrumb-item'
import type { JSX } from 'react'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { nodeLink } from './node-link.tsx'
import { useTranslation } from 'react-i18next'

interface NodeBreadcrumbProps {
  readonly deck: MindmapGroup
  readonly interviewId: string
  readonly path: readonly NodeRecord[]
}

export function NodeBreadcrumb({ deck, interviewId, path }: NodeBreadcrumbProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const [current] = path.toReversed()

  return (
    <Breadcrumb aria-label={t('page.list.path')}>
      <BreadcrumbItem aria-current={current ? undefined : 'page'} as={nodeLink(interviewId)}>
        {deck.name}
      </BreadcrumbItem>
      {path.map(({ id, text }) => (
        <BreadcrumbItem
          aria-current={id === current?.id ? 'page' : undefined}
          as={nodeLink(interviewId, id)}
          key={id}
        >
          {text}
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  )
}

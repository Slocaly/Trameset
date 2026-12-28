import { ChevronRight, Folder } from 'lucide-react'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { NodeDetails } from './NodeDetails.tsx'
import type { NodeKind } from '#src/routes/questions/-db/node.collection.ts'

interface NodeSummaryProps {
  readonly childCount: number
  readonly kind: NodeKind
  readonly label: string
  readonly rating?: string | undefined
}

export function NodeSummary({ childCount, kind, label, rating }: NodeSummaryProps): JSX.Element {
  return (
    <span className="flex items-center gap-3">
      {kind === 'group' && (
        <span className="shrink-0 text-fg-muted">
          <Folder aria-hidden="true" size={20} />
        </span>
      )}
      <span className="grid min-w-0 flex-1 gap-1 wrap-anywhere">
        <CardTitle level="h3">{label}</CardTitle>
        <NodeDetails childCount={childCount} kind={kind} rating={rating} />
      </span>
      <span className="shrink-0 text-fg-muted">
        <ChevronRight aria-hidden="true" size={20} />
      </span>
    </span>
  )
}

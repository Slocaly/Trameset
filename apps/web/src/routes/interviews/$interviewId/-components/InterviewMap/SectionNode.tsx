import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { InterviewNodeData } from './interview-node-data.ts'
import type { JSX } from 'react'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from '#src/routes/-components/Mindmap/NodeSides.tsx'
import { UnfoldIcon } from './UnfoldIcon.tsx'

export function SectionNode({
  data: { isUnfolded, label, onToggle },
}: NodeProps & { readonly data: InterviewNodeData }): JSX.Element {
  if (isUnfolded === undefined) {
    return (
      <div className="w-56">
        <Card variant="muted">
          <CardTitle level="h3">{label}</CardTitle>
        </Card>
        <NodeSides />
      </div>
    )
  }

  return (
    <div className="nopan w-56">
      <button
        aria-expanded={isUnfolded}
        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg bg-surface-muted p-4 text-left font-semibold focus-visible:outline-2 focus-visible:outline-accent"
        onClick={onToggle}
        type="button"
      >
        {label}
        <UnfoldIcon isUnfolded={isUnfolded} />
      </button>
      <NodeSides />
    </div>
  )
}

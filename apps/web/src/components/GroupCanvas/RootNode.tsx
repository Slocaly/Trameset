import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import type { NodeProps } from '@xyflow/react'
import { NodeSides } from './NodeSides.tsx'
import { RootCard } from './RootCard.tsx'

export function RootNode({
  data: { label },
}: NodeProps & { readonly data: MindmapLabel }): JSX.Element {
  return (
    <div className="w-56">
      <RootCard label={label} />
      <NodeSides />
    </div>
  )
}

import type { DroppedNode } from './drop.ts'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { OnConnectEnd } from '@xyflow/react'
import { dropFromPointer } from './drop.ts'
import { useState } from 'react'

interface DroppedNodeState {
  readonly closeDrop: () => void
  readonly drop: DroppedNode | undefined
  readonly startDrop: OnConnectEnd
}

function useDroppedNode(group: MindmapGroup): DroppedNodeState {
  const [drop, setDrop] = useState<DroppedNode>()

  const startDrop: OnConnectEnd = (_event, { fromNode, isValid, to, toNode }) => {
    if (isValid === true || toNode || !to) {
      return
    }

    const { label } = fromNode.data
    setDrop(
      dropFromPointer(
        group,
        { id: fromNode.id, label: typeof label === 'string' ? label : '' },
        to,
      ),
    )
  }

  const closeDrop = (): void => {
    setDrop(undefined)
  }

  return { closeDrop, drop, startDrop }
}

export { useDroppedNode }

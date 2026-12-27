import type { DroppedQuestion } from './drop.ts'
import type { MindmapGroup } from './mindmap.ts'
import type { OnConnectEnd } from '@xyflow/react'
import { dropFromPointer } from './drop.ts'
import { useState } from 'react'

interface DroppedQuestionState {
  readonly closeDrop: () => void
  readonly drop: DroppedQuestion | undefined
  readonly startDrop: OnConnectEnd
}

function useDroppedQuestion(group: MindmapGroup): DroppedQuestionState {
  const [drop, setDrop] = useState<DroppedQuestion>()

  const startDrop: OnConnectEnd = (_event, { fromNode, isValid, to, toNode }) => {
    if (isValid === true || toNode || !to) {
      return
    }

    const { label } = fromNode.data
    setDrop(
      dropFromPointer(
        group,
        {
          id: fromNode.id,
          label: typeof label === 'string' ? label : '',
          position: fromNode.internals.positionAbsolute,
        },
        to,
      ),
    )
  }

  const closeDrop = (): void => {
    setDrop(undefined)
  }

  return { closeDrop, drop, startDrop }
}

export { useDroppedQuestion }

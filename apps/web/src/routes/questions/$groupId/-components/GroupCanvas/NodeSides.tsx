import { Handle, Position } from '@xyflow/react'
import type { JSX } from 'react'
import type { NodeSide } from '#src/routes/questions/$groupId/-db/node.collection.ts'

const anchors: Record<NodeSide, Position> = {
  bottom: Position.Bottom,
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
}

const sides = ['top', 'right', 'bottom', 'left'] as const

export function NodeSides(): JSX.Element {
  return (
    <>
      {sides.map((side) => (
        <Handle
          id={side}
          isConnectableEnd={false}
          key={side}
          position={anchors[side]}
          type="source"
        />
      ))}
    </>
  )
}

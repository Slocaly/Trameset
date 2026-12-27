import { Handle, Position } from '@xyflow/react'
import type { QuestionPosition, QuestionSide } from '#src/db/question.collection.ts'
import type { JSX } from 'react'
import type { MindmapLabel } from './mindmap.ts'
import { NewQuestionDialog } from '#src/components/NewQuestionDialog/NewQuestionDialog.tsx'

interface NodeSideProps {
  readonly data: MindmapLabel
  readonly nodeId: string
  readonly origin: QuestionPosition
  readonly side: QuestionSide
}

const anchors: Record<QuestionSide, Position> = {
  bottom: Position.Bottom,
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
}

const buttonPlacements: Record<QuestionSide, string> = {
  bottom: 'nopan absolute -bottom-12 left-1/2 -translate-x-1/2',
  left: 'nopan absolute top-1/2 -left-14 -translate-y-1/2',
  right: 'nopan absolute top-1/2 -right-14 -translate-y-1/2',
  top: 'nopan absolute -top-12 left-1/2 -translate-x-1/2',
}

export function NodeSide({ data, nodeId, origin, side }: NodeSideProps): JSX.Element {
  return (
    <>
      <Handle id={side} isConnectableEnd={false} position={anchors[side]} type="source" />
      <div className={buttonPlacements[side]}>
        <NewQuestionDialog
          groupId={data.groupId}
          origin={origin}
          parentId={nodeId === data.groupId ? undefined : nodeId}
          parentLabel={data.label}
          side={side}
        />
      </div>
    </>
  )
}

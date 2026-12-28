import type { QuestionPosition, QuestionSide } from '#src/db/question.collection.ts'

const nodeWidth = 224
const nodeHeight = 72

const rootPosition: QuestionPosition = { x: 0, y: 0 }

const opposites: Record<QuestionSide, QuestionSide> = {
  bottom: 'top',
  left: 'right',
  right: 'left',
  top: 'bottom',
}

const legacyGap = 24
const firstLegacyRow = 1

function legacyPosition(index: number): QuestionPosition {
  return { x: 0, y: (index + firstLegacyRow) * (nodeHeight + legacyGap) }
}

function sideToward(origin: QuestionPosition, target: QuestionPosition): QuestionSide {
  const deltaX = target.x - origin.x
  const deltaY = target.y - origin.y

  if (Math.abs(deltaX) >= Math.abs(deltaY)) {
    return deltaX >= 0 ? 'right' : 'left'
  }

  return deltaY >= 0 ? 'bottom' : 'top'
}

export { legacyPosition, nodeHeight, nodeWidth, opposites, rootPosition, sideToward }
